import React, {
  createContext,
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import ReactMarkdown, { type Components } from 'react-markdown';
import { useLocation } from 'react-router-dom';
import remarkGfm from 'remark-gfm';
import remarkSupersub from 'remark-supersub';
import rehypeRaw from 'rehype-raw';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import { h } from 'hastscript';
import type { PluggableList } from 'unified';

export interface ZoomedImage {
  src: string;
  alt: string;
}

interface MarkdownRendererProps {
  content: string;
  /**
   * Legacy: receives the rendered zoomable <img> nodes once per content
   * change. When provided (or when onImageClick is), the parent owns zooming
   * and the built-in lightbox is disabled.
   */
  setZoomableImages?: (images: HTMLImageElement[]) => void;
  /** Called when a zoomable image is clicked. Disables the built-in lightbox. */
  onImageClick?: (image: ZoomedImage) => void;
  frontmatter?: Record<string, string | number | boolean | null>;
}

const FALLBACK_IMAGE = '/assets/Images/SugarNewsLogo.webp';

/* ------------------------------------------------------------------ */
/* Markdown pre-processing (custom syntax extensions)                  */
/* ------------------------------------------------------------------ */

const EMOJI_MAP: Record<string, string> = {
  smile: '😊',
  heart: '❤️',
  thumbsup: '👍',
  thumbsdown: '👎',
  rocket: '🚀',
  star: '⭐',
  fire: '🔥',
  warning: '⚠️',
  info: 'ℹ️',
  check: '✅',
  x: '❌',
  eyes: '👀',
  tada: '🎉',
  bug: '🐛',
  sparkles: '✨',
  wrench: '🔧',
  gear: '⚙️',
  bulb: '💡',
  package: '📦',
  memo: '📝',
  link: '🔗',
  lock: '🔒',
  unlock: '🔓',
  zap: '⚡',
  boom: '💥',
  computer: '💻',
  phone: '📱',
  email: '📧',
  calendar: '📅',
  clock: '🕐',
  house: '🏠',
  car: '🚗',
  plane: '✈️',
  coffee: '☕',
  pizza: '🍕',
};

const EMOJI_REGEX = new RegExp(`:(${Object.keys(EMOJI_MAP).join('|')}):`, 'g');

const ALERT_TYPES: Record<string, { box: string; text: string }> = {
  note: {
    box: 'bg-blue-50 border-blue-200 dark:bg-blue-500/10 dark:border-blue-500/30',
    text: 'text-blue-800 dark:text-blue-200',
  },
  tip: {
    box: 'bg-green-50 border-green-200 dark:bg-green-500/10 dark:border-green-500/30',
    text: 'text-green-800 dark:text-green-200',
  },
  important: {
    box: 'bg-purple-50 border-purple-200 dark:bg-purple-500/10 dark:border-purple-500/30',
    text: 'text-purple-800 dark:text-purple-200',
  },
  warning: {
    box: 'bg-yellow-50 border-yellow-200 dark:bg-yellow-500/10 dark:border-yellow-500/30',
    text: 'text-yellow-800 dark:text-yellow-200',
  },
  caution: {
    box: 'bg-red-50 border-red-200 dark:bg-red-500/10 dark:border-red-500/30',
    text: 'text-red-800 dark:text-red-200',
  },
};

/** Fenced code blocks and inline code spans: left untouched by the rewrites below. */
const CODE_REGEX = /(^|\n)(```|~~~)[\s\S]*?\n\2[^\n]*|`[^`\n]+`/g;
const CODE_PLACEHOLDER = /\uE000(\d+)\uE000/g;

const processMarkdownContent = (content: string): string => {
  const codeSegments: string[] = [];
  let processed = content.replace(CODE_REGEX, (match) => {
    codeSegments.push(match);
    return `\uE000${codeSegments.length - 1}\uE000`;
  });

  processed = processed
    // Emoji shortcodes (single pass)
    .replace(EMOJI_REGEX, (_, name: string) => EMOJI_MAP[name])
    // ==highlight==
    .replace(
      /==([\s\S]*?)==/g,
      '<mark class="rounded bg-yellow-200 px-1 text-gray-900 dark:bg-yellow-500/40 dark:text-gray-100">$1</mark>',
    )
    // [[kbd]]
    .replace(
      /\[\[([^\]]+)\]\]/g,
      '<kbd class="rounded border border-gray-300 bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-800 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200">$1</kbd>',
    )
    // :::details Title ... :::
    .replace(
      /:::details\s+(.*?)\n([\s\S]*?):::/gim,
      '<details class="my-4 overflow-hidden rounded-md border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">' +
        '<summary class="cursor-pointer border-b border-gray-200 bg-gray-50 px-4 py-3 font-medium text-gray-800 transition-colors duration-150 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600">$1</summary>' +
        '<div class="px-4 py-3 text-gray-700 dark:text-gray-300">$2</div></details>',
    )
    // :::note|tip|important|warning|caution Title ... :::
    .replace(
      /:::(\w+)\s*(.*?)\n([\s\S]*?):::/gim,
      (_, type: string, title: string, body: string) => {
        const alert = ALERT_TYPES[type.toLowerCase()] ?? ALERT_TYPES.note;
        return (
          `<div class="my-4 rounded-md border p-4 ${alert.box}">` +
          `<div class="mb-2"><strong class="${alert.text} text-sm font-semibold tracking-wide uppercase">${type}${title ? `: ${title}` : ''}</strong></div>` +
          `<div class="${alert.text}">${body}</div></div>`
        );
      },
    )
    // [youtube: VIDEO_ID]
    .replace(
      /\[youtube:\s*([\w-]+)\]/gim,
      (_, videoId: string) =>
        '<div class="mx-auto my-8 max-w-4xl"><div class="relative aspect-video overflow-hidden rounded-md bg-black shadow-md">' +
        `<iframe src="https://www.youtube-nocookie.com/embed/${videoId}?autoplay=0&rel=0&modestbranding=1" class="absolute inset-0 h-full w-full border-0" ` +
        'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy" title="YouTube video player"></iframe></div></div>',
    );

  return processed.replace(
    CODE_PLACEHOLDER,
    (_, index: string) => codeSegments[Number(index)],
  );
};

/* ------------------------------------------------------------------ */
/* unified plugins (module scope: built once)                          */
/* ------------------------------------------------------------------ */

const SANITIZE_SCHEMA = {
  ...defaultSchema,
  tagNames: [
    ...(defaultSchema.tagNames || []),
    'mark',
    'iframe',
    'details',
    'summary',
    'kbd',
    'del',
    'ins',
    'figure',
    'figcaption',
  ],
  attributes: {
    ...defaultSchema.attributes,
    mark: ['class', 'data-*'],
    iframe: [
      'src',
      'allow',
      'allowfullscreen',
      'frameborder',
      'title',
      'style',
      'width',
      'height',
      'loading',
      'class',
    ],
    details: ['open', 'class'],
    summary: ['class'],
    kbd: ['class'],
    figure: ['class'],
    figcaption: ['class'],
    div: ['class', 'style'],
    '*': [
      ...(defaultSchema.attributes?.['*'] || []),
      'className',
      'data-*',
      'aria-*',
    ],
  },
  protocols: { ...defaultSchema.protocols, src: ['http', 'https', 'data'] },
};

const PERMALINK_ICON = h(
  'svg',
  {
    className: 'inline h-4 w-4 align-[-0.1em]',
    fill: 'currentColor',
    viewBox: '0 0 20 20',
    ariaHidden: 'true',
  },
  [
    h('path', {
      d: 'M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5z',
    }),
    h('path', {
      d: 'M7.414 15.414a2 2 0 01-2.828-2.828l3-3a2 2 0 012.828 0 1 1 0 001.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5z',
    }),
  ],
);

const REMARK_PLUGINS: PluggableList = [remarkGfm, remarkSupersub];

const REHYPE_PLUGINS: PluggableList = [
  rehypeRaw,
  [rehypeSanitize, SANITIZE_SCHEMA],
  rehypeSlug,
  [
    rehypeAutolinkHeadings,
    {
      behavior: 'append',
      properties: {
        // Plain inline (not inline-block) plus the word joiner in `content`:
        // the icon can never wrap away from the heading's last word.
        className: [
          'ml-2',
          'whitespace-nowrap',
          'text-blue-600',
          'dark:text-blue-400',
          'opacity-0',
          'group-hover:opacity-100',
          'focus:opacity-100',
          'transition-opacity',
          'no-underline',
        ],
        ariaLabel: 'Permalink to section',
        title: 'Permalink to section',
      },
      content: [{ type: 'text', value: '\u2060' }, PERMALINK_ICON],
    },
  ],
];

/* ------------------------------------------------------------------ */
/* Element renderers (module scope: stable identities, no remounts)    */
/* ------------------------------------------------------------------ */

/** react-markdown passes the hast `node`; keep it off the DOM. */
function omitNode<T extends object>(props: T): Omit<T, 'node'> {
  const { node, ...rest } = props as T & { node?: unknown };
  void node;
  return rest;
}

const HEADING_BASE =
  'group scroll-mt-24 text-gray-900 dark:text-gray-100 [overflow-wrap:anywhere]';

const HEADING_CLASSES = {
  h1: `${HEADING_BASE} my-6 border-b border-gray-200 pb-2 text-3xl font-bold dark:border-gray-700`,
  h2: `${HEADING_BASE} my-5 border-b border-gray-200 pb-1 text-2xl font-semibold dark:border-gray-700`,
  h3: `${HEADING_BASE} my-4 text-xl font-semibold`,
  h4: `${HEADING_BASE} my-3 text-lg font-semibold`,
  h5: `${HEADING_BASE} my-3 text-base font-semibold`,
  h6: `${HEADING_BASE} my-3 text-sm font-semibold tracking-wide text-gray-600 uppercase dark:text-gray-300`,
} as const;

const createHeading = (Tag: keyof typeof HEADING_CLASSES) => {
  const Heading = (props: React.ComponentPropsWithoutRef<typeof Tag>) => (
    <Tag {...omitNode(props)} className={HEADING_CLASSES[Tag]} />
  );
  Heading.displayName = Tag;
  return Heading;
};

/** Image used when a markdown image has an empty src. */
const FrontmatterImageContext = createContext<string | undefined>(undefined);

const MarkdownImage = (props: React.ComponentPropsWithoutRef<'img'>) => {
  const { src, alt = '', title, ...rest } = omitNode(props);
  const frontmatterImage = useContext(FrontmatterImageContext);
  const caption = title || alt;
  const imageSrc = !src && frontmatterImage ? frontmatterImage : src;

  // <span> wrappers: images are usually inside a <p>, where <figure>/<div> is invalid.
  return (
    <span className="my-6 flex flex-col items-center">
      <img
        {...rest}
        src={typeof imageSrc === 'string' ? imageSrc : undefined}
        alt={alt}
        title={caption || undefined}
        loading="lazy"
        decoding="async"
        data-zoomable="true"
        className="h-auto max-w-full cursor-zoom-in rounded-md border border-gray-200 object-contain shadow-md dark:border-gray-700"
        onError={(e) => {
          const img = e.currentTarget;
          if (img.dataset.fallback) return;
          img.dataset.fallback = 'true';
          img.src = FALLBACK_IMAGE;
        }}
      />
      {caption && (
        <span className="mt-3 block text-center text-sm text-gray-600 italic dark:text-gray-400">
          {caption}
        </span>
      )}
    </span>
  );
};

const copyText = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.cssText = 'position:fixed;opacity:0;';
    document.body.appendChild(textArea);
    textArea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textArea);
    return ok;
  }
};

/** Fenced code block: language label, Copy button, horizontally scrollable body. */
const CodeBlock = (props: React.ComponentPropsWithoutRef<'pre'>) => {
  const { children, ...rest } = omitNode(props);
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  // The child is the <code> element; render it directly (not through the
  // inline `code` renderer) and read its language class.
  const codeElement = React.isValidElement<{
    className?: string;
    children?: React.ReactNode;
  }>(children)
    ? children
    : null;
  const codeClassName = codeElement?.props.className ?? '';
  const language = /language-([\w+#-]+)/.exec(codeClassName)?.[1] ?? 'text';

  const handleCopy = async () => {
    const text = preRef.current?.textContent ?? '';
    if (await copyText(text)) setCopied(true);
  };

  return (
    <div className="relative my-6 overflow-hidden rounded-lg bg-[#1c1c20] shadow-lg ring-1 shadow-black/10 ring-black/10 dark:shadow-black/40 dark:ring-white/10">
      {/* Window title bar */}
      <div className="flex items-center gap-3 border-b border-white/5 bg-[#26262b] py-1 pr-1.5 pl-4">
        <div className="flex gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-linear-to-b from-[#ff7b72] to-[#e5413a] shadow-[inset_0_1px_0_rgba(255,255,255,.45),0_0_0_.5px_rgba(0,0,0,.35)]" />
          <span className="h-3 w-3 rounded-full bg-linear-to-b from-[#ffd25f] to-[#f2a516] shadow-[inset_0_1px_0_rgba(255,255,255,.45),0_0_0_.5px_rgba(0,0,0,.35)]" />
          <span className="h-3 w-3 rounded-full bg-linear-to-b from-[#5ee06a] to-[#22a83a] shadow-[inset_0_1px_0_rgba(255,255,255,.45),0_0_0_.5px_rgba(0,0,0,.35)]" />
        </div>
        <span className="flex-1 truncate text-center font-mono text-xs tracking-wide text-gray-400 lowercase">
          {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className={`flex min-h-9 items-center gap-1.5 rounded px-3 text-xs font-medium transition-colors duration-150 ${
            copied
              ? 'text-green-400'
              : 'text-gray-400 hover:bg-white/10 hover:text-white'
          }`}
          aria-label={copied ? 'Copied' : 'Copy code to clipboard'}
        >
          {copied ? (
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
          ) : (
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
          )}
          <span aria-live="polite">{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
      <div className="relative overflow-x-auto [scrollbar-color:rgb(255_255_255/.2)_transparent]">
        <pre
          {...rest}
          ref={preRef}
          className="w-max min-w-full px-5 py-4 text-sm leading-relaxed text-gray-100 sm:px-6"
        >
          {codeElement ? (
            <code className={`${codeClassName} block font-mono whitespace-pre`}>
              {codeElement.props.children}
            </code>
          ) : (
            children
          )}
        </pre>
      </div>
    </div>
  );
};

const ExternalLinkIcon = () => (
  <svg
    className="ml-0.5 inline h-3 w-3 align-baseline"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
    />
  </svg>
);

const MarkdownLink = (props: React.ComponentPropsWithoutRef<'a'>) => {
  const { href: rawHref = '#', children, className, ...rest } = omitNode(props);
  const { pathname, search } = useLocation();
  // index.html sets <base href="/">, so a bare "#section" would point to the
  // homepage when the link is copied or opened in a new tab.
  const href = rawHref.startsWith('#')
    ? `${pathname}${search}${rawHref}`
    : rawHref;
  // Heading permalinks come styled from rehype-autolink-headings.
  if (className) {
    return (
      <a {...rest} href={href} className={className}>
        {children}
      </a>
    );
  }
  const isExternal = /^https?:\/\//.test(href);
  return (
    <a
      {...rest}
      href={href}
      className="font-medium text-blue-600 transition-colors duration-150 hover:text-blue-800 hover:underline focus-visible:underline dark:text-blue-400 dark:hover:text-blue-300 [overflow-wrap:anywhere]"
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
    >
      {children}
      {isExternal && <ExternalLinkIcon />}
    </a>
  );
};

/** Plain element renderer with fixed classes. */
const styled = <T extends keyof React.JSX.IntrinsicElements>(
  Tag: T,
  className: string,
) => {
  const Styled = (props: React.ComponentPropsWithoutRef<T>) =>
    React.createElement(Tag, { ...omitNode(props), className });
  Styled.displayName = `Markdown(${Tag})`;
  return Styled;
};

const COMPONENTS: Components = {
  // The page already renders the title as its h1, so a markdown "# ..."
  // keeps the h1 look but is an h2 in the outline.
  h1: Object.assign(
    (props: React.ComponentPropsWithoutRef<'h2'>) => (
      <h2 {...omitNode(props)} className={HEADING_CLASSES.h1} />
    ),
    { displayName: 'Markdown(h1)' },
  ),
  h2: createHeading('h2'),
  h3: createHeading('h3'),
  h4: createHeading('h4'),
  h5: createHeading('h5'),
  h6: createHeading('h6'),
  p: styled(
    'p',
    'my-4 leading-relaxed text-gray-700 dark:text-gray-300 [overflow-wrap:anywhere]',
  ),
  blockquote: styled(
    'blockquote',
    'my-4 rounded-r-md border-l-3 border-blue-500 bg-blue-50 px-5 py-2 text-blue-800 italic shadow-sm dark:border-blue-400 dark:bg-gray-800/40 dark:text-blue-300',
  ),
  pre: CodeBlock,
  code: styled(
    'code',
    'rounded border border-gray-200 bg-gray-100 px-2 py-1 font-mono text-sm text-pink-600 dark:border-gray-700 dark:bg-gray-800 dark:text-rose-300 [overflow-wrap:anywhere]',
  ),
  img: MarkdownImage,
  table: (props) => (
    <div className="relative my-6 overflow-x-auto rounded-md border border-gray-200 shadow-sm dark:border-gray-700">
      <table
        {...omitNode(props)}
        className="min-w-full divide-y divide-gray-200 dark:divide-gray-700"
      />
    </div>
  ),
  thead: styled('thead', 'bg-gray-50 dark:bg-gray-800'),
  tbody: styled(
    'tbody',
    'divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-900',
  ),
  tr: styled(
    'tr',
    'transition-colors duration-150 hover:bg-gray-50 dark:hover:bg-gray-800',
  ),
  th: styled(
    'th',
    'border-r border-gray-200 px-4 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase last:border-r-0 sm:px-6 dark:border-gray-700 dark:text-gray-400',
  ),
  td: styled(
    'td',
    'border-r border-gray-200 px-4 py-4 text-sm whitespace-nowrap text-gray-900 last:border-r-0 sm:px-6 dark:border-gray-700 dark:text-gray-100',
  ),
  ul: styled('ul', 'my-4 list-disc space-y-1 pl-6'),
  ol: styled('ol', 'my-4 list-decimal space-y-1 pl-6'),
  li: styled(
    'li',
    'leading-relaxed text-gray-700 dark:text-gray-300 [overflow-wrap:anywhere]',
  ),
  a: MarkdownLink,
  strong: styled('strong', 'font-semibold text-gray-900 dark:text-gray-100'),
  em: styled('em', 'italic text-gray-700 dark:text-gray-300'),
  del: styled('del', 'text-gray-500 line-through dark:text-gray-400'),
  hr: styled('hr', 'my-8 border-t border-gray-300 dark:border-gray-700'),
  input: (props) => (
    <input
      {...omitNode(props)}
      disabled
      className="mr-2 h-4 w-4 rounded align-middle accent-blue-600"
    />
  ),
  sub: styled('sub', 'text-xs'),
  sup: styled('sup', 'text-xs'),
  mark: styled(
    'mark',
    'rounded bg-yellow-200 px-1 text-gray-900 dark:bg-yellow-500/40 dark:text-gray-100',
  ),
  kbd: styled(
    'kbd',
    'rounded border border-gray-300 bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-800 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200',
  ),
  details: (props) => (
    <details
      {...omitNode(props)}
      className="my-4 overflow-hidden rounded-md border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800"
    />
  ),
  summary: styled(
    'summary',
    'min-h-11 cursor-pointer border-b border-gray-200 bg-gray-50 px-4 py-3 font-medium text-gray-800 transition-colors duration-150 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600',
  ),
};

/* ------------------------------------------------------------------ */
/* Lightbox                                                           */
/* ------------------------------------------------------------------ */

const ImageLightbox = ({
  image,
  onClose,
}: {
  image: ZoomedImage;
  onClose: () => void;
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.classList.add('overflow-hidden');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('overflow-hidden');
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={image.alt || 'Image preview'}
      onClick={onClose}
    >
      <img
        src={image.src}
        alt={image.alt}
        className="max-h-[90vh] max-w-full rounded-md object-contain"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="absolute top-3 right-3 flex min-h-11 min-w-11 items-center justify-center rounded-full bg-black/60 text-2xl leading-none text-white transition-colors duration-150 hover:bg-black/80"
        aria-label="Close image preview"
      >
        ×
      </button>
    </div>,
    document.body,
  );
};

/* ------------------------------------------------------------------ */
/* Renderer                                                           */
/* ------------------------------------------------------------------ */

/** Resolve a fragment even when it contains a literal percent sign. */
const decodeFragment = (fragment: string): string => {
  try {
    return decodeURIComponent(fragment);
  } catch {
    return fragment;
  }
};

const scrollToHash = () => {
  const id = decodeFragment(window.location.hash.slice(1));
  if (!id) return;
  document.getElementById(id)?.scrollIntoView({ block: 'start' });
};

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  content,
  setZoomableImages,
  onImageClick,
  frontmatter,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [zoomed, setZoomed] = useState<ZoomedImage | null>(null);
  const parentOwnsZoom = Boolean(setZoomableImages || onImageClick);

  const processedContent = useMemo(
    () => processMarkdownContent(content),
    [content],
  );

  // Legacy API: hand the parent this article's zoomable images once per content change.
  useEffect(() => {
    if (!setZoomableImages || !rootRef.current) return;
    setZoomableImages(
      Array.from(
        rootRef.current.querySelectorAll<HTMLImageElement>(
          'img[data-zoomable="true"]',
        ),
      ),
    );
  }, [processedContent, setZoomableImages]);

  // Honor a #fragment once the content is in the DOM, and on back/forward.
  useEffect(() => {
    const timer = window.setTimeout(scrollToHash, 0);
    window.addEventListener('popstate', scrollToHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('popstate', scrollToHash);
    };
  }, [processedContent]);

  // One delegated handler for in-page anchors and image zoom.
  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement;

      const anchor = target.closest<HTMLAnchorElement>('a[href*="#"]');
      if (
        anchor &&
        anchor.origin === window.location.origin &&
        anchor.pathname === window.location.pathname &&
        anchor.search === window.location.search
      ) {
        // Let the browser open a new tab or window.
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        const hash = anchor.hash;
        const id = decodeFragment(hash.slice(1));
        const destination = id && document.getElementById(id);
        if (destination) {
          e.preventDefault();
          window.history.pushState(
            null,
            '',
            `${window.location.pathname}${window.location.search}${hash}`,
          );
          destination.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      if (
        target instanceof HTMLImageElement &&
        target.dataset.zoomable === 'true' &&
        !target.closest('a')
      ) {
        const image = { src: target.currentSrc || target.src, alt: target.alt };
        if (onImageClick) onImageClick(image);
        else if (!setZoomableImages) setZoomed(image);
      }
    },
    [onImageClick, setZoomableImages],
  );

  const closeLightbox = useCallback(() => setZoomed(null), []);

  const frontmatterImage =
    frontmatter?.image != null ? String(frontmatter.image) : undefined;

  return (
    <FrontmatterImageContext.Provider value={frontmatterImage}>
      <div
        ref={rootRef}
        onClick={handleClick}
        className="max-w-none text-base text-gray-700 dark:text-gray-300"
      >
        <ReactMarkdown
          remarkPlugins={REMARK_PLUGINS}
          rehypePlugins={REHYPE_PLUGINS}
          components={COMPONENTS}
        >
          {processedContent}
        </ReactMarkdown>
      </div>
      {zoomed && !parentOwnsZoom && (
        <ImageLightbox image={zoomed} onClose={closeLightbox} />
      )}
    </FrontmatterImageContext.Provider>
  );
};

/**
 * Memoized: only re-renders when the content, the zoom callbacks or the
 * fallback image change (callers often pass a fresh `frontmatter` object).
 */
export default memo(
  MarkdownRenderer,
  (prev, next) =>
    prev.content === next.content &&
    prev.setZoomableImages === next.setZoomableImages &&
    prev.onImageClick === next.onImageClick &&
    prev.frontmatter?.image === next.frontmatter?.image,
);
