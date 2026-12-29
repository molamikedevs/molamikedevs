import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import AskAiButton from '@/components/chat/ask-ai-button';
import ThemeToggle from '@/components/theme/theme-toggle';
import { siteConfig } from '@/config/site';

const sections = [
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'Ask', href: '#ask' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  return (
    <header className="gutter sticky top-0 z-40 bg-background pt-[var(--safe-top)]">
      <nav
        aria-label="Primary"
        className="flex min-h-18 items-center justify-between gap-3"
      >
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5 rounded-lg text-base font-extrabold max-[24rem]:text-sm sm:text-lg"
        >
          <Image
            src="/icon.svg"
            alt=""
            width={36}
            height={36}
            unoptimized
            className="size-9"
          />
          <span className="whitespace-nowrap max-[23rem]:sr-only">
            {siteConfig.name}
          </span>
        </Link>

        <ul className="flex items-center gap-1 font-semibold">
          {sections.map((section) => (
            <li key={section.href} className="max-md:hidden">
              <a
                href={section.href}
                className="inline-flex min-h-11 items-center rounded-lg px-3.5 transition-colors hover:bg-card"
              >
                {section.label}
              </a>
            </li>
          ))}

          <li className="sm:hidden">
            <AskAiButton iconOnly className="rounded-lg" />
          </li>

          <li>
            <ThemeToggle />
          </li>

          {siteConfig.cv.available && (
            <li className="ml-1">
              <a
                href={siteConfig.cv.path}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1 rounded-lg bg-primary px-4 font-bold text-primary-foreground transition-transform active:scale-[0.97] sm:px-5"
              >
                CV
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
