import { cn } from 'cn';
import { ArrowUpRight } from 'lucide-react';

import type { ProjectLink } from '@/constants/index';

type ProjectLinksProps = {
  links: ProjectLink[];
  primaryClassName: string;
  secondaryClassName: string;
};

export default function ProjectLinks({
  links,
  primaryClassName,
  secondaryClassName,
}: ProjectLinksProps) {
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex min-h-12 items-center gap-1.5 rounded-lg px-5 font-bold transition-transform active:scale-[0.97]',
              link.kind === 'primary'
                ? primaryClassName
                : cn('inset-ring-2', secondaryClassName),
            )}
          >
            {link.label}
            <span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
