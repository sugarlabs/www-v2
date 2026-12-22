import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';
import { fileNameFromPath, parseFrontmatter } from '../src/utils/frontmatter.ts';

const VIRTUAL_ID = 'virtual:posts-index';
const RESOLVED_ID = '\0' + VIRTUAL_ID;

/** Frontmatter keys the post listings need; bodies are left out. */
const KEYS = [
  'title',
  'excerpt',
  'category',
  'date',
  'slug',
  'author',
  'description',
  'tags',
  'image',
];

/** A post's id (its file name without `.md`) and listing frontmatter. */
export interface PostIndexEntry {
  id: string;
  frontmatter: Record<string, string | string[]>;
}

/**
 * Read the listing frontmatter of every post in `dir`, in file name order.
 * Shared with the news feed plugin so both read posts the same way.
 */
export const readPostsIndex = (dir: string): PostIndexEntry[] =>
  fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => {
      const { frontmatter } = parseFrontmatter(
        fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n'),
      );
      const picked: Record<string, string | string[]> = {};
      for (const key of KEYS) {
        if (frontmatter[key] !== undefined) picked[key] = frontmatter[key];
      }
      return { id: fileNameFromPath(file), frontmatter: picked };
    });

/**
 * Exposes `virtual:posts-index`: the frontmatter of every post, read at build
 * time, so list pages (News, Authors, Tags) don't download every post body.
 */
export default function postsIndex(postsDir: string): Plugin {
  const dir = path.resolve(postsDir);

  const build = () => readPostsIndex(dir);

  return {
    name: 'posts-index',
    resolveId: (id) => (id === VIRTUAL_ID ? RESOLVED_ID : undefined),
    load(id) {
      if (id !== RESOLVED_ID) return;
      return `export default ${JSON.stringify(build())};`;
    },
    configureServer(server) {
      const reload = (file: string) => {
        if (!file.startsWith(dir) || !file.endsWith('.md')) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) server.reloadModule(mod);
      };
      server.watcher.on('add', reload);
      server.watcher.on('change', reload);
      server.watcher.on('unlink', reload);
    },
  };
}
