'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Github, Menu } from 'lucide-react';
import { navConfig } from '@/config/nav';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SiteSearch } from '@/components/SiteSearch';
import { RootProvider } from 'fumadocs-ui/provider/astro';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

function SiteNavContent() {
  const [open, setOpen] = useState(false);
  const [pathname, setPathname] = useState('/');

  useEffect(() => setPathname(window.location.pathname), []);

  function isActive(href: string) {
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  }

  return (
    <header className="pe-site-nav sticky top-0 z-50 w-full border-b-2 bg-background/95 backdrop-blur-xl">
      <div className="site-container flex h-[4.5rem] items-center gap-6">
        <a href="/" className="group flex shrink-0 items-center gap-3" aria-label="PECommunity For Platformers - 平台工程社区首页">
          <img src="/favicon.png" alt="" className="size-8 rounded-none border border-foreground transition-transform group-hover:rotate-3" />
          <div className="leading-none">
            <span className="block text-sm font-bold tracking-[-0.02em]">PECommunity</span>
            <span className="mt-1 hidden font-mono text-[0.58rem] tracking-[0.13em] text-muted-foreground sm:block">FOR PLATFORMERS</span>
          </div>
        </a>

        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="主导航">
          {navConfig.mainNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={cn(
                'relative rounded-full px-3.5 py-2 text-sm transition-colors hover:text-foreground',
                isActive(item.href) ? 'font-medium text-foreground' : 'text-muted-foreground',
              )}
            >
              {item.title}
              {isActive(item.href) && <span className="absolute inset-x-3.5 -bottom-[1.05rem] h-0.5 bg-[#ff5a36]" />}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-2">
          <div className="hidden sm:block"><SiteSearch /></div>
          <Button asChild variant="ghost" size="icon" className="hidden sm:inline-flex">
            <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub 仓库"><Github className="size-4" /></a>
          </Button>
          <ThemeToggle />
          <Button asChild className="ml-1 hidden rounded-none border-2 border-foreground bg-[#ff5a36] px-4 text-[#101614] shadow-[3px_3px_0_#00a88f] hover:bg-[#ff5a36]/90 md:inline-flex">
            <a href={siteConfig.joinUrl} target="_blank" rel="noopener noreferrer">
              加入社区 <ArrowUpRight className="size-3.5" />
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" aria-label="打开导航菜单"><Menu className="size-5" /></Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm p-0">
              <SheetHeader className="border-b p-6 text-left">
                <SheetTitle>探索 PECommunity</SheetTitle>
                <SheetDescription>连接平台工程知识、实践与社区。</SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col gap-1 p-4" aria-label="移动端导航">
                {navConfig.mainNav.map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-4 py-3.5 text-base transition-colors hover:bg-accent',
                      isActive(item.href) ? 'bg-accent font-medium text-foreground' : 'text-muted-foreground',
                    )}
                  >
                    <span>{item.title}</span>
                    <span className="font-mono text-xs opacity-50">{String(index + 1).padStart(2, '0')}</span>
                  </a>
                ))}
              </nav>
              <div className="mt-auto grid gap-3 border-t p-6">
                <Button asChild className="rounded-full">
                  <a href={siteConfig.joinUrl} target="_blank" rel="noopener noreferrer">加入社区 <ArrowUpRight /></a>
                </Button>
                <Button asChild variant="outline" className="rounded-full">
                  <a href={siteConfig.github} target="_blank" rel="noopener noreferrer"><Github /> GitHub 开源仓库</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}


export function SiteNav() {
  const [pathname, setPathname] = useState('/');

  useEffect(() => setPathname(window.location.pathname), []);

  return (
    <RootProvider pathname={pathname} search={{ enabled: false }}>
      <SiteNavContent />
    </RootProvider>
  );
}
