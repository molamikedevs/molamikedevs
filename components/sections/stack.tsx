'use client';

import { cn } from 'cn';
import { useRef, useState, type CSSProperties } from 'react';

import { useTour, type TourStep } from '@/components/common/use-tour';
import { projects, stackGroups, type ProjectId } from '@/constants/index';

const markerSteps: TourStep<ProjectId>[] = [
  { at: 150, value: 'dersly' },
  { at: 2400, value: 'estatly' },
  { at: 4700, value: 'tinymoviez' },
  { at: 6600, value: 'dersly' },
];

const markerColors: Record<ProjectId, { color: string; text: string }> = {
  dersly: { color: 'var(--dersly)', text: 'var(--dersly-foreground)' },
  estatly: { color: 'var(--estatly-accent)', text: 'var(--estatly)' },
  tinymoviez: {
    color: 'var(--tinymoviez)',
    text: 'var(--tinymoviez-foreground)',
  },
};

// The marker runs over the skills in reading order.
const skillOrder = stackGroups
  .flatMap((group) => group.skills)
  .map((skill) => skill.name);

// Pick a project and the highlighter marks the tools it was built with.
export default function Stack() {
  const rows = useRef<HTMLDivElement>(null);
  const [project, setProject] = useState<ProjectId | null>(null);
  const stopTour = useTour(rows, markerSteps, setProject);

  function pickProject(nextProject: ProjectId) {
    stopTour();
    setProject(nextProject);
  }

  function markerStyle(skill: string) {
    if (!project) return undefined;

    return {
      '--marker-color': markerColors[project].color,
      '--marker-text': markerColors[project].text,
      '--order': skillOrder.indexOf(skill),
    } as CSSProperties;
  }

  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="gutter relative bg-background pt-[clamp(3.5rem,7vw,7rem)]"
    >
      <div className="mx-auto max-w-390">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <h2
            id="stack-title"
            className="font-serif text-[clamp(2.0625rem,4.6vw,4.5rem)] leading-[1.02] font-extrabold tracking-[-0.02em]"
          >
            What I build with
          </h2>

          <div
            role="group"
            aria-label="Mark the tools used in a project"
            className="flex flex-wrap items-center gap-2"
          >
            <span className="mr-1.5 text-muted-foreground">
              Mark what I used in
            </span>
            {projects.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => pickProject(option.id)}
                aria-pressed={option.id === project}
                style={
                  option.id === project
                    ? {
                        backgroundColor: markerColors[option.id].color,
                        color: markerColors[option.id].text,
                      }
                    : undefined
                }
                className={cn(
                  'inline-flex min-h-12 cursor-pointer items-center rounded-lg px-5 font-bold transition-transform active:scale-[0.97]',
                  option.id !== project && 'inset-ring-2 inset-ring-border',
                )}
              >
                {option.name}
              </button>
            ))}
          </div>
        </div>

        <div ref={rows} className="mt-[clamp(1.75rem,3.4vw,3.25rem)]">
          {stackGroups.map((group) => (
            <div
              key={group.label}
              className="flex flex-wrap gap-x-8 gap-y-1.5 border-t-2 py-[clamp(1rem,1.7vw,1.625rem)]"
            >
              <h3 className="w-35 shrink-0 pt-[0.7em] text-lg leading-snug font-bold text-muted-foreground">
                {group.label}
              </h3>
              <ul className="flex flex-[1_1_20rem] flex-wrap gap-x-[clamp(1.125rem,2vw,2.125rem)] gap-y-[0.42em] font-serif text-[clamp(1.5625rem,2.9vw,2.875rem)] leading-tight font-bold tracking-[-0.02em]">
                {group.skills.map((skill) => {
                  const isMarked =
                    project !== null && skill.usedIn.includes(project);

                  return (
                    <li key={skill.name}>
                      {/* A new key restarts the marker when the project changes. */}
                      <span
                        key={project}
                        style={isMarked ? markerStyle(skill.name) : undefined}
                        className={cn(
                          '-mx-[0.14em] inline-block rounded-[0.1em] px-[0.14em] pb-[0.04em] leading-[1.16]',
                          isMarked && 'marker-swipe',
                        )}
                      >
                        {skill.name}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
