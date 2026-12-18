import { getCollection } from 'astro:content';
import { loader } from 'fumadocs-core/source';
import { toFumadocsSource } from '@fumadocs/astro/source';

const published = (entry: { id: string; data: { draft: boolean } }) => !entry.data.draft && !entry.id.includes('README');

const [glossaryPages, translationPages, articlePages, monthlyPages, eventPages] = await Promise.all([
  getCollection('glossary', published),
  getCollection('translations', published),
  getCollection('articles', published),
  getCollection('monthly', published),
  getCollection('events', published),
]);

export const glossarySource = loader(toFumadocsSource(glossaryPages), { baseUrl: '/glossary' });
export const handbookSource = loader(toFumadocsSource(translationPages), { baseUrl: '/translations' });
export const articleSource = loader(toFumadocsSource(articlePages), { baseUrl: '/articles' });
export const monthlySource = loader(toFumadocsSource(monthlyPages), { baseUrl: '/monthly' });
export const eventSource = loader(toFumadocsSource(eventPages), { baseUrl: '/events' });

export const allContentSources = [
  articleSource,
  handbookSource,
  monthlySource,
  glossarySource,
  eventSource,
];
