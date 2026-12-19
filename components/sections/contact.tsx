import { ArrowUpRight } from 'lucide-react';

import CopyButton from '@/components/common/copy-button';
import StationHeading from '@/components/common/station-heading';
import { siteConfig } from '@/config/site';
import { lineStyle } from '@/lib/line-style';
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
      style={lineStyle('red')}
      className="scroll-mt-24 pt-[clamp(4.5rem,9vw,7.5rem)] pb-10"
    >
      <StationHeading
        id="contact-title"
        kicker="Terminus"
        title={LOCATION.terminus}
      />

      <p className="mt-4 max-w-[60ch] text-lg text-muted-foreground">
        {LOCATION.contactLine} Email is the fastest way to reach me.
      </p>

      <a
        href={`mailto:${siteConfig.email}`}
        data-motion="email"
        className="mt-6 block w-fit max-w-full rounded-lg text-[clamp(1.75rem,5.6vw,4.5rem)] leading-[1.05] font-extrabold tracking-[-0.03em] [overflow-wrap:anywhere] transition-colors hover:text-line-red"
      >
        {emailUser}
        <wbr />@{emailDomain}
      </a>

      <div className="mt-7 flex flex-wrap items-center gap-2.5">
        <CopyButton value={siteConfig.email} label="Copy address" />

        {profiles.map((profile) => (
          <a
            key={profile.label}
            href={profile.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-1 rounded-full bg-card px-5 text-[15px] font-bold transition-colors hover:bg-accent"
          >
            {profile.label}
            <span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        ))}
      </div>
    </section>
  );
}
