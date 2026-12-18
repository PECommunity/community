export interface NavItem {
  title: string;
  href: string;
  items?: NavItem[];
}

export const navConfig = {
  mainNav: [
    { title: '首页', href: '/' },
    { title: '博客', href: '/blog' },
    { title: '刊物', href: '/journal' },
    { title: '知识库', href: '/glossary' },
    { title: '活动', href: '/events' },
    { title: '实验室', href: '/lab' },
    { title: '关于', href: '/about' },
  ] satisfies NavItem[],
  contentNav: [
    { title: '全部博客', href: '/blog' },
    { title: '原创文章', href: '/articles' },
    { title: '翻译文章', href: '/translations' },
    { title: '社区刊物', href: '/journal' },
  ] satisfies NavItem[],
};
