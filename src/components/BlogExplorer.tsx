'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight, CalendarDays, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

type Collection = 'articles' | 'translations';

type BlogPostView = {
  href: string;
  title: string;
  description?: string;
  collection: Collection;
  dateLabel: string;
  dateTime?: string;
  authors: string[];
  tags: string[];
};

const filters: Array<{ value: 'all' | Collection; label: string }> = [
  { value: 'all', label: '全部' },
  { value: 'articles', label: '原创' },
  { value: 'translations', label: '翻译' },
];

const labels: Record<Collection, string> = {
  articles: '原创',
  translations: '翻译',
};

export function BlogExplorer({ posts }: { posts: BlogPostView[] }) {
  const [filter, setFilter] = useState<'all' | Collection>('all');
  const [query, setQuery] = useState('');
  const normalizedQuery = query.trim().toLocaleLowerCase('zh-CN');
  const visiblePosts = useMemo(() => posts.filter((post) => {
    if (filter !== 'all' && post.collection !== filter) return false;
    if (!normalizedQuery) return true;
    return [post.title, post.description, ...post.authors, ...post.tags]
      .filter(Boolean)
      .join(' ')
      .toLocaleLowerCase('zh-CN')
      .includes(normalizedQuery);
  }), [filter, normalizedQuery, posts]);

  return (
    <div>
      <div className="mb-12 flex flex-col gap-5 border-b pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" aria-label="按栏目筛选">
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={filter === item.value}
              onClick={() => setFilter(item.value)}
              className={cn(
                'rounded-none border px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring',
                filter === item.value
                  ? 'border-foreground bg-foreground text-background'
                  : 'bg-transparent text-muted-foreground hover:border-foreground/30 hover:text-foreground',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <label className="relative block w-full lg:max-w-xs">
          <span className="sr-only">搜索博客</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索标题、作者或标签"
            className="h-10 w-full rounded-none border bg-card pl-10 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </label>
      </div>

      <p className="mb-5 font-mono text-xs tracking-wide text-muted-foreground" aria-live="polite">
        {String(visiblePosts.length).padStart(2, '0')} 篇内容
      </p>

      <div className="divide-y">
        {visiblePosts.map((post, index) => (
          <article key={post.href} className="group relative grid gap-4 py-7 sm:grid-cols-[7rem_1fr_auto] sm:gap-7 sm:py-9">
            <a href={post.href} className="absolute inset-0 z-10 focus-visible:ring-2 focus-visible:ring-ring" aria-label={`阅读：${post.title}`}></a>
            <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
              <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
              <span className="text-xs font-medium text-primary">{labels[post.collection]}</span>
            </div>
            <div className="max-w-3xl">
              <h2 className="text-xl font-semibold tracking-[-0.025em] text-balance transition-colors group-hover:text-primary sm:text-2xl">
                {post.title}
              </h2>
              {post.description && <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">{post.description}</p>}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-3.5" />
                  <time dateTime={post.dateTime}>{post.dateLabel}</time>
                </span>
                {post.authors.length > 0 && <span>{post.authors.join('、')}</span>}
                {post.tags.slice(0, 3).map((tag) => <span key={tag}>#{tag}</span>)}
              </div>
            </div>
            <ArrowUpRight className="hidden size-5 text-muted-foreground transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary sm:mt-2 sm:block" />
          </article>
        ))}
      </div>

      {visiblePosts.length === 0 && (
        <div className="rounded-none border border-dashed py-20 text-center">
          <p className="font-medium">没有找到匹配的内容</p>
          <button type="button" className="mt-3 text-sm text-primary hover:underline" onClick={() => { setFilter('all'); setQuery(''); }}>
            清除筛选
          </button>
        </div>
      )}
    </div>
  );
}
