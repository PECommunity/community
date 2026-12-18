import { createSearchAPI } from 'fumadocs-core/search/server';
import { allContentSources } from '@/lib/source';

export const prerender = true;

const pages = allContentSources.flatMap((source) => source.getPages());
const search = createSearchAPI('simple', {
  language: 'multilingual',
  indexes: async () => Promise.all(pages.map(async (page) => ({
    title: page.data.title,
    description: page.data.description,
    content: await page.data.getText('raw'),
    url: page.url,
  }))),
});

export function GET() {
  return search.staticGET();
}
