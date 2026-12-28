import Image from 'next/image';

import ProjectLinks from '@/components/common/project-links';
import { tinymoviez } from '@/constants/index';

export default function TinyMoviez() {
  return (
    <article
      aria-labelledby="tinymoviez-title"
      className="stacked gutter overflow-hidden bg-tinymoviez pt-[clamp(2.5rem,4vw,4.5rem)] text-tinymoviez-foreground"
    >
      <h3
        id="tinymoviez-title"
        data-motion="name-grow"
        className="font-serif text-[13.7vw] leading-[0.95] font-black tracking-[-0.035em] whitespace-nowrap"
      >
        {tinymoviez.name}
      </h3>

      <div className="mt-[clamp(1.5rem,3vw,3rem)] grid gap-x-[clamp(1.75rem,4vw,4.5rem)] gap-y-6 text-lg lg:grid-cols-3">
        <p className="max-w-[42ch]">{tinymoviez.description}</p>
        <p className="max-w-[42ch]">
          <strong>A decision I made.</strong> {tinymoviez.decision}
        </p>
        <ProjectLinks
          links={tinymoviez.links}
          primaryClassName="bg-tinymoviez-foreground text-white"
          secondaryClassName="inset-ring-tinymoviez-foreground"
        />
      </div>

      <div
        data-motion="screen"
        className="mx-auto mt-[clamp(2rem,4vw,4rem)] aspect-[1800/860] max-w-310 overflow-hidden rounded-t-[1.125rem] bg-[#1d2027]"
      >
        <Image
          src={tinymoviez.image.src}
          alt={tinymoviez.image.alt}
          width={tinymoviez.image.width}
          height={tinymoviez.image.height}
          sizes="(min-width: 1300px) 77.5rem, 94vw"
          className="h-auto w-full"
        />
      </div>
    </article>
  );
}
