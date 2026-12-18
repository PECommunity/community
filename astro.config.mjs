// @ts-check

import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fumadocs, { serializeSitemap } from '@fumadocs/astro';

const contentCollections = {
  articles: { dir: 'src/content/articles' },
  monthly: { dir: 'src/content/monthly' },
  translations: { dir: 'src/content/translations' },
  events: { dir: 'src/content/events' },
  glossary: { dir: 'src/content/glossary' },
  share: { dir: 'src/content/share' },
};

export default defineConfig({
  site: 'https://pecommunity.cn',
  redirects: {
    '/monthly': '/journal/platform-engineering',
    '/journal/2024': '/journal/platform-engineering/2024',
    '/journal/2023': '/journal/platform-engineering/2023',
    '/pemm': '/lab/pemm',
    '/coc': '/articles/code-of-conduct',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    fumadocs({
      components: './src/components/mdx.tsx',
      collections: contentCollections,
      rehypeCodeOptions: {
        themes: {
          light: 'github-light',
          dark: 'github-dark',
        },
      },
    }),
    sitemap({ serialize: serializeSitemap }),
  ],
});
