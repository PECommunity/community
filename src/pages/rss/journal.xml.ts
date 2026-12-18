import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getJournalIssues } from '@/lib/content';
import { siteConfig } from '@/config/site';

export const GET: APIRoute = async (context) => {
  const issues = await getJournalIssues();

  return rss({
    title: '平台工程动态 - PECommunity Journal',
    description: '平台工程生态、技术发布与行业变化的月度记录。',
    site: context.site ?? siteConfig.url,
    items: issues.flatMap((issue) => issue.date ? [{
      title: issue.title,
      description: issue.description,
      pubDate: issue.date,
      link: issue.href,
      categories: issue.tags,
    }] : []),
    customData: '<language>zh-CN</language>',
  });
};
