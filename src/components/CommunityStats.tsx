import { NumberTicker } from '@/components/magicui/number-ticker';

interface CommunityStatsProps {
  posts: number;
  articles: number;
  journal: number;
  glossary: number;
}

export function CommunityStats({ posts, articles, journal, glossary }: CommunityStatsProps) {
  const stats = [
    { value: posts, label: '博客内容', suffix: '篇' },
    { value: articles, label: '原创实践', suffix: '篇' },
    { value: journal, label: '社区刊物', suffix: '期' },
    { value: glossary, label: '知识术语', suffix: '个' },
  ];

  return (
    <div className="grid grid-cols-2 divide-x divide-y border-y sm:grid-cols-4 sm:divide-y-0">
      {stats.map((stat, index) => (
        <div className="px-5 py-7 sm:px-8 sm:py-9" key={stat.label}>
          <div className="flex items-baseline gap-1.5">
            <NumberTicker value={stat.value} delay={index * 0.1} className="font-mono text-3xl font-light tracking-[-0.06em] sm:text-4xl" />
            <span className="text-xs text-muted-foreground">{stat.suffix}</span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
