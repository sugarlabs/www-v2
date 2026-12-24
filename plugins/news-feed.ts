import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';
import { postPath } from '../src/components/news/postPath.ts';
import {
  fileNameFromPath,
  frontmatterToString,
  parseFrontmatter,
} from '../src/utils/frontmatter.ts';
import { readPostsIndex } from './posts-index.ts';

/** Where the feed is served from, relative to the site root. */
const FEED_FILE = 'feed.xml';

export interface NewsFeedOptions {
  /** Folder of news post markdown files. */
  postsDir: string;
  /** Folder of author markdown files, used to show author names. */
  authorsDir: string;
  /** Public origin of the site, e.g. `https://www.sugarlabs.org`. */
  siteUrl: string;
  /** How many of the newest posts the feed lists. Defaults to 50. */
  limit?: number;
  /** Image for posts without one, as the News page shows them. */
  defaultImage?: string;
}

/** One feed entry, built from a post's frontmatter. */
interface FeedItem {
  title: string;
  url: string;
  date: Date;
  author: string;
  category: string;
  excerpt: string;
  /** Absolute image URL, or '' when the post has none. */
  image: string;
  /** MIME type of the image, or '' when unknown. */
  imageType: string;
}

/** MIME types of the image formats posts use, by file extension. */
const IMAGE_TYPES: Record<string, string> = {
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

/**
 * Absolute URL of a post image: external URLs are kept, site paths such as
 * `assets/Images/x.webp` are resolved against the site, like the News page.
 */
const imageUrl = (image: string, siteUrl: string): string =>
  /^https?:\/\//.test(image)
    ? image
    : siteUrl + encodeURI('/' + image.replace(/^\/+/, ''));

/**
 * Escape text for use in XML, dropping characters XML 1.0 does not allow.
 */
const escapeXml = (text: string): string =>
  text
    .replace(/[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

/**
 * Map of author slug (and author file name) to display name.
 */
const readAuthorNames = (dir: string): Map<string, string> => {
  const names = new Map<string, string>();
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.md')) continue;
    const { frontmatter } = parseFrontmatter(
      fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n'),
    );
    const name = frontmatterToString(frontmatter.name);
    if (!name) continue;
    names.set(fileNameFromPath(file), name);
    const slug = frontmatterToString(frontmatter.slug);
    if (slug) names.set(slug, name);
  }
  return names;
};

/**
 * The newest posts as feed items, newest first. Template posts and posts
 * without a valid date are left out.
 */
const collectItems = (options: NewsFeedOptions): FeedItem[] => {
  const authorNames = readAuthorNames(path.resolve(options.authorsDir));
  const siteUrl = options.siteUrl.replace(/\/+$/, '');

  return readPostsIndex(path.resolve(options.postsDir))
    .map(({ id, frontmatter }) => {
      const category = frontmatterToString(frontmatter.category);
      const authorField = frontmatterToString(frontmatter.author);
      const slug = frontmatterToString(frontmatter.slug, id);
      const image = frontmatterToString(
        frontmatter.image,
        options.defaultImage ?? '',
      );
      return {
        title: frontmatterToString(frontmatter.title, 'Untitled'),
        url: siteUrl + postPath({ category, slug: encodeURIComponent(slug) }),
        date: new Date(frontmatterToString(frontmatter.date)),
        // A file reference resolves to the author's name; an unknown file
        // reference is left out rather than shown as a path.
        author: authorField.includes('.md')
          ? (authorNames.get(fileNameFromPath(authorField)) ?? '')
          : authorField,
        category,
        excerpt: frontmatterToString(frontmatter.excerpt),
        image: image && imageUrl(image, siteUrl),
        imageType:
          IMAGE_TYPES[path.extname(image.split(/[?#]/)[0]).toLowerCase()] ?? '',
      };
    })
    .filter(
      (item) =>
        item.category.toUpperCase() !== 'TEMPLATE' &&
        !Number.isNaN(item.date.getTime()),
    )
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, options.limit ?? 50);
};

/**
 * Render the RSS 2.0 document for the newest news posts.
 */
export const buildNewsFeed = (options: NewsFeedOptions): string => {
  const siteUrl = options.siteUrl.replace(/\/+$/, '');
  const items = collectItems(options);

  const entries = items.map((item) =>
    [
      '    <item>',
      `      <title>${escapeXml(item.title)}</title>`,
      `      <link>${escapeXml(item.url)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(item.url)}</guid>`,
      `      <pubDate>${item.date.toUTCString()}</pubDate>`,
      item.author && `      <dc:creator>${escapeXml(item.author)}</dc:creator>`,
      item.category && `      <category>${escapeXml(item.category)}</category>`,
      item.excerpt &&
        `      <description>${escapeXml(item.excerpt)}</description>`,
      // Media RSS: the thumbnail feed readers show next to the entry.
      item.image &&
        `      <media:content url="${escapeXml(item.image)}" medium="image"${
          item.imageType ? ` type="${item.imageType}"` : ''
        } />`,
      '    </item>',
    ]
      .filter(Boolean)
      .join('\n'),
  );

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/">',
    '  <channel>',
    '    <title>Sugar Labs News</title>',
    `    <link>${siteUrl}/news</link>`,
    `    <atom:link href="${siteUrl}/${FEED_FILE}" rel="self" type="application/rss+xml" />`,
    '    <description>Discover the latest innovations, community updates, and educational insights from the Sugar Labs ecosystem</description>',
    '    <language>en</language>',
    // The newest post's date, so the same posts always build the same feed.
    items[0] &&
      `    <lastBuildDate>${items[0].date.toUTCString()}</lastBuildDate>`,
    ...entries,
    '  </channel>',
    '</rss>',
    '',
  ]
    .filter((line) => line !== undefined)
    .join('\n');
};

/**
 * Publishes an RSS feed of the newest news posts at `/feed.xml`: written into
 * the build output, and served live by the dev server.
 */
export default function newsFeed(options: NewsFeedOptions): Plugin {
  return {
    name: 'news-feed',
    configureServer(server) {
      server.middlewares.use(`/${FEED_FILE}`, (_req, res) => {
        res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
        res.end(buildNewsFeed(options));
      });
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: FEED_FILE,
        source: buildNewsFeed(options),
      });
    },
  };
}
