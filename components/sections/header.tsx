import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

import AskAiButton from '@/components/chat/ask-ai-button';
import ThemeToggle from '@/components/theme/theme-toggle';
import { siteConfig } from '@/config/site';

const sections = [
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-background/85 pt-[var(--safe-top)] backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-[77.5rem] items-center justify-between gap-3 px-5 py-2.5 sm:px-8"
      >
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2 rounded-full text-base font-extrabold sm:gap-2.5 sm:text-lg"
        >
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-full bg-primary text-xs sm:size-9 sm:text-[13px] text-primary-foreground"
          >
            MD
          </span>
          <span className="whitespace-nowrap max-[23rem]:sr-only">
            {siteConfig.name}
          </span>
        </Link>

        <ul className="flex items-center gap-1 text-[15px] font-semibold">
          {sections.map((section) => (
            <li key={section.href} className="max-sm:hidden">
              <a
                href={section.href}
                className="inline-flex min-h-11 items-center rounded-full px-3.5 transition-colors hover:bg-card"
              >
                {section.label}
              </a>
            </li>
          ))}

          <li className="sm:hidden">
            <AskAiButton iconOnly />
          </li>

          {siteConfig.cv.available && (
            <li>
              <a
                href={siteConfig.cv.path}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1 rounded-full bg-primary px-4 font-bold text-primary-foreground transition-opacity sm:px-5 hover:opacity-85"
              >
                CV
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            </li>
          )}

          <li className="ml-1">
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </header>
  );
}
