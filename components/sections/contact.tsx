import { ArrowUpRight } from 'lucide-react';

import CopyButton from '@/components/common/copy-button';
import HireDiagram from '@/components/sections/hire-diagram';
import { siteConfig } from '@/config/site';
import { LOCATION } from '@/lib/location';

const profiles = [
  { label: 'LinkedIn', href: siteConfig.links.linkedin },
  { label: 'GitHub', href: siteConfig.links.github },
];

export default function Contact() {
  const [emailUser, emailDomain] = siteConfig.email.split('@');

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="gutter relative bg-contact pt-[clamp(3rem,5.4vw,5.5rem)] text-white"
    >
      <div className="mx-auto max-w-390">
        <h2 id="contact-title" className="sr-only">
          Hire me in {LOCATION.destination}.
        </h2>
        <HireDiagram />

        <p className="relative mt-5 max-w-[44ch] text-[1.1875rem] lg:-mt-[12.5vw] lg:max-w-[min(44ch,38vw)]">
          {LOCATION.contactLine} Email is the fastest way to reach me.
        </p>

        <a
          href={`mailto:${siteConfig.email}`}
          className="mt-[clamp(2rem,5vw,5rem)] block w-fit max-w-full font-serif text-[clamp(1.125rem,5.6vw,5.5rem)] leading-[1.15] font-extrabold tracking-[-0.02em] underline decoration-[0.05em] underline-offset-[0.14em] [overflow-wrap:anywhere]"
        >
          {emailUser}
          <wbr />@{emailDomain}
        </a>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <CopyButton value={siteConfig.email} label="Copy address" />

          {profiles.map((profile) => (
            <a
              key={profile.label}
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-1.5 rounded-lg px-5 font-bold inset-ring-2 inset-ring-white transition-transform active:scale-[0.97]"
            >
              {profile.label}
              <span className="sr-only"> (opens in a new tab)</span>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
