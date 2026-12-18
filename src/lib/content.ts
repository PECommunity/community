import { getCollection, type CollectionEntry } from 'astro:content';

export const blogCollections = ['articles', 'translations'] as const;
export type BlogCollection = (typeof blogCollections)[number];
export type ContentCollection = BlogCollection | 'monthly';

export const collectionMeta: Record<ContentCollection, {
  label: string;
  englishLabel: string;
  href: string;
  description: string;
  cover: string;
  color: string;
}> = {
  articles: {
    label: '原创',
    englishLabel: 'Original',
    href: '/articles',
    description: '平台工程实践、经验与原创思考',
    cover: '/og/articles.png',
    color: '#0d9488',
  },
  translations: {
    label: '翻译',
    englishLabel: 'Translations',
    href: '/translations',
    description: '连接全球视野与中文实践',
    cover: '/og/translations.png',
    color: '#2563eb',
  },
  monthly: {
    label: '刊物',
    englishLabel: 'Journal',
    href: '/journal',
    description: '记录平台工程生态与行业变化',
    cover: '/og/journal.png',
    color: '#7c3aed',
  },
};

type BlogEntry = CollectionEntry<ContentCollection>;

export interface BlogPost {
  id: string;
  collection: ContentCollection;
  href: string;
  title: string;
  description?: string;
  date?: Date;
  updatedDate?: Date;
  tags: string[];
  authors: string[];
  cover?: string;
}

export interface EventSummary {
  id: string;
  href: string;
  title: string;
  description?: string;
  date?: Date;
  endDate?: Date;
  location?: string;
  isOnline: boolean;
  registrationUrl?: string;
  upcoming: boolean;
}

export function slugOf(entry: { id: string }) {
  return entry.id.replace(/\.(md|mdx)$/, '');
}

export function formatDate(date?: Date, options?: Intl.DateTimeFormatOptions) {
  if (!date) return '日期待补充';
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
    ...options,
  }).format(date);
}

function isPublished(entry: BlogEntry) {
  return !entry.data.draft && !entry.id.includes('README');
}

function isHandbook(entry: BlogEntry) {
  return entry.collection === 'translations' && entry.id.startsWith('backstage-doc/');
}

function toBlogPost(entry: BlogEntry): BlogPost {
  const collection = entry.collection as ContentCollection;
  const authors = 'authors' in entry.data && entry.data.authors?.length
    ? entry.data.authors
    : 'author' in entry.data && entry.data.author
      ? [entry.data.author]
      : [];

  return {
    id: entry.id,
    collection,
    href: `/${collection}/${slugOf(entry)}`,
    title: entry.data.title,
    description: entry.data.description,
    date: entry.data.pubDate,
    updatedDate: entry.data.updatedDate,
    tags: entry.data.tags,
    authors,
    cover: entry.data.cover,
  };
}

export type BlogFeedPost = BlogPost & { collection: BlogCollection };

export async function getBlogPosts(collection?: BlogCollection, includeHandbook = false): Promise<BlogFeedPost[]> {
  const groups = await Promise.all(
    blogCollections.map((name) => getCollection(name, (entry) => isPublished(entry) && (includeHandbook || !isHandbook(entry)))),
  );

  return groups
    .flat()
    .filter((entry) => !collection || entry.collection === collection)
    .map((entry) => toBlogPost(entry) as BlogFeedPost)
    .sort((a, b) => (b.date?.valueOf() ?? 0) - (a.date?.valueOf() ?? 0));
}

export interface JournalIssue extends Omit<BlogPost, 'collection'> {
  collection: 'monthly';
  year: number;
  slug: string;
}

export async function getJournalIssues(): Promise<JournalIssue[]> {
  const entries = await getCollection('monthly', (entry) => !entry.data.draft && !entry.id.includes('README'));
  return entries
    .map((entry) => ({
      ...toBlogPost(entry),
      collection: 'monthly' as const,
      year: entry.data.pubDate?.getUTCFullYear() ?? 0,
      slug: slugOf(entry),
    }))
    .sort((a, b) => (b.date?.valueOf() ?? 0) - (a.date?.valueOf() ?? 0));
}

export async function getContentStats() {
  const [posts, journal, glossary] = await Promise.all([
    getBlogPosts(),
    getJournalIssues(),
    getCollection('glossary', (entry) => !entry.data.draft),
  ]);

  return {
    posts: posts.length,
    articles: posts.filter((post) => post.collection === 'articles').length,
    translations: posts.filter((post) => post.collection === 'translations').length,
    journal: journal.length,
    glossary: glossary.length,
  };
}

export async function getEvents(): Promise<EventSummary[]> {
  const events = await getCollection('events', (entry) => !entry.data.draft && !entry.id.includes('README'));
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return events
    .map((entry) => {
      const endDate = entry.data.endDate ?? entry.data.eventDate;
      return {
        id: entry.id,
        href: `/events/${slugOf(entry)}`,
        title: entry.data.title,
        description: entry.data.description,
        date: entry.data.eventDate ?? entry.data.pubDate,
        endDate,
        location: entry.data.location,
        isOnline: entry.data.isOnline,
        registrationUrl: entry.data.registrationUrl,
        upcoming: endDate ? endDate.valueOf() >= today.valueOf() : false,
      };
    })
    .sort((a, b) => {
      if (a.upcoming !== b.upcoming) return a.upcoming ? -1 : 1;
      const direction = a.upcoming ? 1 : -1;
      return direction * ((a.date?.valueOf() ?? 0) - (b.date?.valueOf() ?? 0));
    });
}
