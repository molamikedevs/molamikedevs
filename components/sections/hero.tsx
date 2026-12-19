import TransitMap from '@/components/sections/transit-map';
import { siteConfig } from '@/config/site';
import { LOCATION } from '@/lib/location';

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="grid min-h-[min(100svh,56rem)] items-center gap-10 pt-28 pb-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 lg:pt-24"
    >
      <div>
        <h1
          id="hero-title"
          className="rise-in text-[clamp(2.5rem,5.6vw,4.875rem)] leading-[1.02] font-extrabold tracking-[-0.03em]"
        >
          I design and build software end to end, from the database schema to
          the screen.
        </h1>

        <p className="rise-in mt-5 max-w-[36ch] text-[clamp(1.125rem,1.6vw,1.375rem)] leading-snug text-muted-foreground [animation-delay:150ms]">
          I teach English, and I build the software my students learn on.
        </p>

        <div className="rise-in mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 [animation-delay:300ms]">
          <p className="text-xl font-extrabold">{siteConfig.person}</p>
          <p className="font-medium text-muted-foreground">{siteConfig.role}</p>
          <p className="font-medium text-muted-foreground">{LOCATION.label}</p>
          {siteConfig.availability.open && (
            <p className="inline-flex items-center gap-2 font-bold">
              <span
                aria-hidden="true"
                className="signal-pulse size-2.5 rounded-full bg-signal"
              />
              {siteConfig.availability.label}
            </p>
          )}
        </div>

        <div className="rise-in mt-8 flex flex-wrap gap-2.5 [animation-delay:450ms]">
          <a
            href="#work"
            className="inline-flex min-h-12 items-center rounded-full bg-primary px-6 font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            See my work
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center rounded-full bg-card px-6 font-bold transition-transform hover:-translate-y-0.5"
          >
            Get in touch
          </a>
        </div>
      </div>

      <TransitMap />
    </section>
  );
}
