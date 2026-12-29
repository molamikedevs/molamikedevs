import { ArrowUpRight } from 'lucide-react';

import { siteConfig } from '@/config/site';

const SOURCE_URL = `${siteConfig.links.github}/molamikedevs`;

// Continues the contact section, and leaves room for the assistant button.
// It overlaps the section by a pixel, so no line shows between the two blues.
export default function Footer() {
  return (
    <footer className="gutter relative -mt-px bg-contact pt-[clamp(3rem,6vw,6rem)] pb-[calc(1.75rem+var(--safe-bottom))] text-[15px] text-white sm:pb-[calc(5.5rem+var(--safe-bottom))]">
      <div className="mx-auto flex max-w-390 flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}
        </p>

        <a
          href={SOURCE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4"
        >
          View source
          <span className="sr-only"> (opens in a new tab)</span>
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
      </div>
    </footer>
  );
}
