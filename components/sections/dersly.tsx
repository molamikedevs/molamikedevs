import Image from 'next/image';

import ProjectLinks from '@/components/common/project-links';
import TallyMarks from '@/components/common/tally-marks';
import { dersly, DERSLY_STUDENTS } from '@/constants/index';

export default function Dersly() {
  return (
    <article
      aria-labelledby="dersly-title"
      className="stacked bg-dersly pt-[clamp(2.5rem,5vw,5.5rem)] text-dersly-foreground"
    >
      <div className="gutter flex flex-wrap items-end gap-x-12 gap-y-6">
        <h3
          id="dersly-title"
          data-motion="name-rise"
          className="flex-auto font-serif text-[clamp(5.5rem,17vw,18.75rem)] leading-[0.92] font-black tracking-[-0.035em]"
        >
          {dersly.name}
        </h3>
        <p className="max-w-[40ch] flex-[1_1_20rem] text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.45] lg:mb-[1.4vw]">
          {dersly.description}
        </p>
      </div>

      <div className="mt-[clamp(1.75rem,4vw,4rem)] grid items-end gap-x-[clamp(1.75rem,4vw,4.5rem)] gap-y-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="gutter lg:pr-0">
          <TallyMarks
            count={DERSLY_STUDENTS}
            label={`Tally of ${DERSLY_STUDENTS} students`}
            className="h-auto w-full max-w-95"
          />
          <p className="mt-3.5 text-xl font-bold">
            <span data-motion="tally-count">{DERSLY_STUDENTS}</span> students
            use it. It is live now.
          </p>

          <p className="mt-7 max-w-[40ch]">
            <strong>A decision I made.</strong> {dersly.decision}
          </p>
          <p className="mt-4 max-w-[40ch]">
            Built with {dersly.stack.slice(0, -1).join(', ')} and{' '}
            {dersly.stack.at(-1)}.
          </p>

          <div className="mt-7">
            <ProjectLinks
              links={dersly.links}
              primaryClassName="bg-dersly-foreground text-dersly"
              secondaryClassName="inset-ring-dersly-foreground"
            />
          </div>
          <p className="mt-4 max-w-[40ch]">
            {dersly.codeNote}{' '}
            <a href="#contact" className="font-bold underline underline-offset-4">
              Ask me for a walkthrough
            </a>
            .
          </p>
        </div>

        {/* The crop ends above a row of cards that the full screenshot cuts in half. */}
        <div
          data-motion="shot"
          className="aspect-[2534/1165] overflow-hidden rounded-l-[1.125rem] max-lg:ml-5"
        >
          <Image
            src={dersly.image.src}
            alt={dersly.image.alt}
            width={dersly.image.width}
            height={dersly.image.height}
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="h-auto w-full"
          />
        </div>
      </div>

      <ul
        aria-label="Dersly features"
        className="gutter flex flex-wrap gap-x-9 gap-y-2.5 py-[clamp(2rem,3.6vw,3.5rem)] font-serif text-[clamp(1.375rem,2.1vw,2.125rem)] leading-tight font-bold tracking-[-0.02em] lg:justify-between"
      >
        {dersly.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </article>
  );
}
