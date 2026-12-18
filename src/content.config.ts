import { defineCollection } from 'astro:content';
import { z } from 'zod';
import { pageLoader } from '@fumadocs/astro/loaders';

const contentFields = {
  title: z.string(),
  description: z.string().optional(),
  pubDate: z.coerce.date().optional(),
  updatedDate: z.coerce.date().optional(),
  cover: z.string().optional(),
  coverColor: z.string().optional(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
};

const contributionFields = {
  author: z.string().optional(),
  authors: z.array(z.string()).optional(),
  editors: z.array(z.string()).optional(),
  reviewers: z.array(z.string()).optional(),
};

const articles = defineCollection({
  loader: pageLoader('articles'),
  schema: z.object({
    ...contentFields,
    ...contributionFields,
  }),
});

const monthly = defineCollection({
  loader: pageLoader('monthly'),
  schema: z.object({
    ...contentFields,
    ...contributionFields,
  }),
});

const translations = defineCollection({
  loader: pageLoader('translations'),
  schema: z.object({
    ...contentFields,
    ...contributionFields,
    originalUrl: z.url().optional(),
    originalAuthor: z.string().optional(),
    translator: z.string().optional(),
    translators: z.array(z.string()).optional(),
  }),
});

const events = defineCollection({
  loader: pageLoader('events'),
  schema: z.object({
    ...contentFields,
    ...contributionFields,
    eventDate: z.coerce.date().optional(),
    endDate: z.coerce.date().optional(),
    location: z.string().optional(),
    isOnline: z.boolean().default(false),
    registrationUrl: z.url().optional(),
    organizers: z.array(z.string()).optional(),
    type: z.string().optional(),
  }),
});

const glossary = defineCollection({
  loader: pageLoader('glossary'),
  schema: z.object({
    title: z.string(),
    titleEn: z.string().optional(),
    abbreviation: z.string().optional(),
    description: z.string().optional(),
    cover: z.string().optional(),
    coverColor: z.string().optional(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum([
      'core-concept',
      'platform-product',
      'team-role',
      'methodology',
      'user-experience',
      'technical-practice',
    ]).optional(),
    relatedTerms: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const share = defineCollection({
  loader: pageLoader('share'),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

export const collections = {
  articles,
  monthly,
  translations,
  events,
  glossary,
  share,
};
