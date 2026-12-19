import { cn } from 'cn';
import { ArrowUpRight } from 'lucide-react';

import ProjectFrame from '@/components/common/project-frame';
import StationRing from '@/components/common/station-ring';
import type { Project } from '@/constants/index';
import { lineStyle } from '@/lib/line-style';

type ProjectLineProps = {
  project: Project;
};

export default function ProjectLine({ project }: ProjectLineProps) {
  return (
    <article
      id={project.id}
      aria-labelledby={`${project.id}-title`}
      data-motion="project"
      style={lineStyle(project.tone)}
      className="scroll-mt-24 pt-[clamp(4.5rem,9vw,7.5rem)]"
    >
      <div className="relative flex items-center gap-4">
        <span
          aria-hidden="true"
          data-motion="branch"
          className="absolute top-1/2 left-[calc(var(--spine-x)_-_var(--line-pad))] h-2.5 w-(--line-pad) origin-left -translate-y-1/2 bg-(--line)"
        />
        <StationRing centered />
        <span
          aria-hidden="true"
          className="relative grid size-12 shrink-0 place-items-center rounded-full bg-(--line) text-xl font-extrabold text-(--line-fg) sm:size-15 sm:text-[26px]"
        >
          {project.name.charAt(0)}
        </span>
        <h3
          id={`${project.id}-title`}
          className="text-[clamp(2rem,4.4vw,3.5rem)] leading-none font-extrabold tracking-[-0.025em]"
        >
          {project.name}
        </h3>
      </div>
      <p className="mt-2 font-semibold text-muted-foreground">
        {project.kind} line
      </p>

      <div className="mt-6 grid items-center gap-6 lg:grid-cols-12 lg:gap-11">
        <div className="lg:col-span-7">
          <ProjectFrame image={project.desktop} />
        </div>

        <div
          data-motion="details"
          className="flex min-w-0 flex-col gap-4 lg:col-span-5"
        >
          <p className="inline-flex items-center gap-2 text-sm font-bold">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full bg-signal"
            />
            {project.status}
          </p>

          <p className="max-w-[52ch] text-[17px] leading-relaxed">
            {project.description}
          </p>

          <p className="border-l-4 border-(--line) pl-3.5 text-[15px] leading-relaxed text-muted-foreground">
            <span className="font-bold text-foreground">
              A decision I made:{' '}
            </span>
            {project.decision}
          </p>

          <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
            {project.stack.map((item) => (
              <li
                key={item}
                data-motion="chip"
                className="rounded-full bg-chip px-3 py-1.5 text-[13px] font-semibold"
              >
                {item}
              </li>
            ))}
          </ul>

          <ul className="flex flex-wrap items-center gap-2">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'inline-flex min-h-11 items-center gap-1.5 rounded-full text-[15px] font-bold transition-transform hover:-translate-y-0.5',
                    link.kind === 'primary' &&
                      'bg-(--line) px-5 text-(--line-fg)',
                    link.kind === 'secondary' && 'bg-card px-5 hover:bg-accent',
                    link.kind === 'text' && 'px-2 underline underline-offset-4',
                  )}
                >
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </li>
            ))}
          </ul>

          {project.demoNote && (
            <p className="text-sm text-muted-foreground">{project.demoNote}</p>
          )}
        </div>
      </div>

      <ol
        aria-label={`${project.name} features`}
        className="relative mt-9 grid gap-3.5 sm:grid-cols-5 sm:gap-0"
      >
        <span
          aria-hidden="true"
          data-motion="stops-line"
          className="absolute top-3 bottom-3 left-2.5 w-2 rounded-full bg-(--line) sm:top-2.5 sm:right-3.5 sm:bottom-auto sm:left-3.5 sm:h-2 sm:w-auto"
        />
        {project.stops.map((stop) => (
          <li
            key={stop}
            className="relative flex items-center gap-3 text-sm font-bold sm:flex-col sm:gap-2.5 sm:text-center"
          >
            <span
              aria-hidden="true"
              data-motion="stop"
              className="size-7 shrink-0 rounded-full border-[6px] border-foreground bg-background"
            />
            {stop}
          </li>
        ))}
      </ol>
    </article>
  );
}
