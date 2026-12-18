import { getCollection } from 'astro:content';
import type * as PageTree from 'fumadocs-core/page-tree';
import { glossaryCategories } from '@/config/glossary';
import { glossarySource } from '@/lib/source';

const entries = await getCollection('glossary', (entry) => !entry.data.draft);
const sourcePages = new Map(
  glossarySource.pageTree.children
    .filter((node): node is PageTree.Item => node.type === 'page')
    .map((node) => [node.url, node]),
);

function pageNode(id: string, title: string): PageTree.Item {
  const url = `/glossary/${id.replace(/\.(md|mdx)$/, '')}`;
  return sourcePages.get(url) ?? { $id: url, type: 'page', name: title, url };
}

const groups: PageTree.Folder[] = Object.entries(glossaryCategories).map(([slug, category]) => {
  const children = entries
    .filter((entry) => entry.data.category === slug)
    .sort((a, b) => a.data.title.localeCompare(b.data.title, 'zh-CN'))
    .map((entry) => pageNode(entry.id, entry.data.title));

  return {
    $id: `glossary-category-${slug}`,
    type: 'folder' as const,
    name: category.label,
    description: category.description,
    collapsible: true,
    children,
  };
}).filter((group) => group.children.length > 0);

const uncategorized = entries
  .filter((entry) => !entry.data.category)
  .map((entry) => pageNode(entry.id, entry.data.title));

if (uncategorized.length > 0) {
  groups.push({
    $id: 'glossary-category-more',
    type: 'folder' as const,
    name: '更多术语',
    collapsible: true,
    children: uncategorized,
  });
}

export const glossaryPageTree: PageTree.Root = {
  ...glossarySource.pageTree,
  children: groups,
};
