import Image from 'next/image';

import ProjectLinks from '@/components/common/project-links';
import RolePermissions from '@/components/sections/role-permissions';
import { estatly, estatlyListings } from '@/constants/index';

export default function Estatly() {
  return (
    <article
      aria-labelledby="estatly-title"
      className="stacked grid gap-x-[clamp(2rem,5vw,5.5rem)] gap-y-12 bg-estatly py-[clamp(3.5rem,7vw,7.5rem)] text-estatly-foreground lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"
    >
      <div className="flex flex-col justify-between">
        <Image
          src={estatly.image.src}
          alt={estatly.image.alt}
          width={estatly.image.width}
          height={estatly.image.height}
          sizes="(min-width: 1024px) 58vw, 96vw"
          data-motion="shot"
          className="h-auto w-[96%] rounded-r-2xl ring-1 ring-estatly-border"
        />
        <Image
          src={estatlyListings.src}
          alt={estatlyListings.alt}
          width={estatlyListings.width}
          height={estatlyListings.height}
          sizes="50vw"
          data-motion="shot-front"
          className="-mt-[7%] ml-auto h-auto w-[86%] rounded-[0.875rem] shadow-[0_30px_60px_rgba(0,0,0,0.6)] ring-1 ring-estatly-border max-lg:hidden"
        />
      </div>

      <div className="gutter lg:pl-0">
        <h3
          id="estatly-title"
          data-motion="name-slide"
          className="font-serif text-[clamp(4.25rem,8vw,9.25rem)] leading-[0.95] font-black tracking-[-0.035em] text-estatly-accent"
        >
          {estatly.name}
        </h3>
        <p className="mt-6 max-w-[46ch] text-[1.1875rem]">
          {estatly.description}
        </p>

        <div className="mt-9">
          <RolePermissions />
        </div>

        <p className="mt-6 max-w-[46ch] text-estatly-muted">
          <strong className="text-estatly-foreground">
            A decision I made.
          </strong>{' '}
          {estatly.decision}
        </p>
        <p className="mt-4 max-w-[46ch] text-estatly-muted">
          Built with {estatly.stack.slice(0, -1).join(', ')} and{' '}
          {estatly.stack.at(-1)}.
        </p>

        <div className="mt-7">
          <ProjectLinks
            links={estatly.links}
            primaryClassName="bg-estatly-accent text-estatly"
            secondaryClassName="inset-ring-estatly-accent"
          />
        </div>
        <p className="mt-3.5 text-[15px] text-estatly-muted">
          {estatly.demoNote}
        </p>
      </div>
    </article>
  );
}
