'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import SearchDialog from 'fumadocs-ui/components/dialog/search-default';
import { useStaticSearch } from 'fumadocs-core/search/client';
import { Button } from '@/components/ui/button';

export function SiteSearch() {
  const [open, setOpen] = useState(false);
  const search = useStaticSearch({ from: '/api/search' });

  return (
    <>
      <Button type="button" variant="ghost" size="icon" onClick={() => setOpen(true)} aria-label="搜索社区内容">
        <Search className="size-4" />
      </Button>
      <SearchDialog {...search} open={open} onOpenChange={setOpen} />
    </>
  );
}
