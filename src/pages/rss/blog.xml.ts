import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getBlogPosts } from '@/lib/content';
import { siteConfig } from '@/config/site';

export const GET: APIRoute = async (context) => {
  const posts = await getBlogPosts();

  return rss({
    title: `${siteConfig.name}博客`,
    description: '平台工程原创实践与全球优质译文。',
    site: context.site ?? siteConfig.url,
    items: posts.flatMap((post) => post.date ? [{
      title: post.title,
      description: post.description,
      pubDate: post.date,
      link: post.href,
      categories: post.tags,
      author: post.authors.join('、') || undefined,
    }] : []),
    customData: '<language>zh-CN</language>',
  });
};
