import type { ReactNode } from 'react';
import type * as PageTree from 'fumadocs-core/page-tree';
import type { TOCItemType } from 'fumadocs-core/toc';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { RootProvider } from 'fumadocs-ui/provider/astro';

interface DocumentShellProps {
  pathname: string;
  tree: PageTree.Root;
  toc: TOCItemType[];
  title: string;
  description?: string;
  eyebrow?: string;
  meta?: string[];
  notice?: string;
  showTitle?: boolean;
  actionHref?: string;
  actionLabel?: string;
  children: ReactNode;
}

export function DocumentShell({ pathname, tree, toc, title, description, eyebrow, meta = [], notice, showTitle = true, actionHref, actionLabel = '查看相关链接', children }: DocumentShellProps) {
  return (
    <RootProvider pathname={pathname} search={{ enabled: false }}>
    <DocsLayout
      tree={tree}
      nav={{ enabled: false }}
      sidebar={{ defaultOpenLevel: 1, collapsible: true }}
      containerProps={{ className: 'docs-shell' }}
    >
      <DocsPage toc={toc} tableOfContent={{ style: 'clerk' }}>
        {eyebrow && <p className="eyebrow mb-4 text-primary">{eyebrow}</p>}
        {showTitle && <DocsTitle>{title}</DocsTitle>}
        {description && <DocsDescription>{description}</DocsDescription>}
        {meta.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
            {meta.map((item) => <span key={item}>{item}</span>)}
          </div>
        )}
        {notice && (
          <div className="mb-8 rounded-none border-2 border-primary/30 bg-primary/[0.055] p-4 text-sm leading-6 text-muted-foreground">
            {notice}
          </div>
        )}
        {actionHref && (
          <a
            href={actionHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-8 inline-flex rounded-none border-2 border-foreground bg-[#ff5a36] px-5 py-2.5 text-sm font-medium text-[#101614] no-underline shadow-[4px_4px_0_#00a88f] transition hover:opacity-90"
          >
            {actionLabel} ↗
          </a>
        )}
        {children}
      </DocsPage>
    </DocsLayout>
    </RootProvider>
  );
}
