import { ArrowUpRight } from 'lucide-react';

import { siteConfig } from '@/config/site';

const SOURCE_URL = `${siteConfig.links.github}/molamikedevs`;

export default function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-[77.5rem] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 pt-6 pb-[calc(6rem+var(--safe-bottom))] text-sm text-muted-foreground sm:px-8">
      <p>
        © {new Date().getFullYear()} {siteConfig.name}
      </p>

      <a
        href={SOURCE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center gap-1 rounded-full underline underline-offset-4 transition-colors hover:text-foreground"
      >
        View source
        <span className="sr-only"> (opens in a new tab)</span>
        <ArrowUpRight aria-hidden="true" className="size-3.5" />
      </a>
    </footer>
  );
}
