export interface JournalSeries {
  slug: string;
  title: string;
  englishTitle: string;
  description: string;
  collection: 'monthly';
  accent: string;
}

export const journalSeries: JournalSeries[] = [
  {
    slug: 'platform-engineering',
    title: '平台工程动态',
    englishTitle: 'Platform Engineering Dispatch',
    description: '每月一期，记录平台工程生态的技术发布、行业变化与值得回看的实践。',
    collection: 'monthly',
    accent: '#B8B0D8',
  },
];

export function getJournalSeries(slug: string) {
  return journalSeries.find((series) => series.slug === slug);
}
