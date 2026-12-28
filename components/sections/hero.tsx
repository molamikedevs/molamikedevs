import SentenceDiagram from '@/components/sections/sentence-diagram';
import { siteConfig } from '@/config/site';
import { LOCATION } from '@/lib/location';

const actionClass =
  'inline-flex min-h-12 items-center rounded-lg px-5 font-bold transition-transform active:scale-[0.97]';

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="gutter pt-[clamp(1.25rem,2.6vw,2.75rem)] pb-[clamp(2.5rem,4vw,4rem)]"
    >
      <h1 id="hero-title" className="sr-only">
        I teach English, and I build the software my students learn on.
      </h1>

      <div className="mx-auto max-w-390">
        <SentenceDiagram
          intro={
            <>
              <p className="text-[clamp(1.5rem,2vw,2rem)] leading-tight font-extrabold tracking-[-0.01em]">
                {siteConfig.person}
              </p>
              <p className="mt-2 max-w-[32ch] text-muted-foreground">
                {siteConfig.role} in {LOCATION.intro}.
                {siteConfig.availability.open &&
                  ` ${siteConfig.availability.label}.`}
              </p>
            </>
          }
          actions={
            <>
              <a
                href="#work"
                className={`${actionClass} bg-pen text-pen-foreground`}
              >
                See my work
              </a>
              <a
                href="#contact"
                className={`${actionClass} inset-ring-2 inset-ring-foreground`}
              >
                Get in touch
              </a>
            </>
          }
        />
      </div>
    </section>
  );
}
