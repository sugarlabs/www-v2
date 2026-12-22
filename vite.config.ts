import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import postsIndex from './plugins/posts-index.ts';
import newsFeed from './plugins/news-feed.ts';

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    postsIndex('src/constants/MarkdownFiles/posts'),
    newsFeed({
      postsDir: 'src/constants/MarkdownFiles/posts',
      authorsDir: 'src/constants/MarkdownFiles/authors',
      siteUrl: 'https://www.sugarlabs.org',
      // Same fallback image the News page shows (DEFAULT_IMAGE in posts-utils).
      defaultImage: '/assets/Images/SugarNewsLogo.webp',
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      // Silence "use client" directive warnings from dependencies (no SSR here).
      onwarn(warning, warn) {
        if (
          warning.code === 'MODULE_LEVEL_DIRECTIVE' &&
          warning.message.includes('"use client"')
        ) {
          return;
        }
        warn(warning);
      },
    },
  },
});
