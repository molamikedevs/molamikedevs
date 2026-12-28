import { ArrowUpRight } from 'lucide-react';

import { getContributions } from '@/lib/github';
import { describeDay, getMonthLabels } from '@/lib/utils';

// Index is the activity level from the API: 0 is none, 4 is the most.
const levelClasses = [
  'bg-chart-1',
  'bg-chart-2',
  'bg-chart-3',
  'bg-chart-4',
  'bg-chart-5',
];

const GITHUB_USERNAME = 'molamikedevs';
const PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

const sectionClass =
  'gutter relative bg-background pt-[clamp(3.5rem,6vw,6rem)] pb-[clamp(3.5rem,7vw,7rem)]';

export default async function Activity() {
  const contributions = await getContributions(GITHUB_USERNAME);

  if (!contributions) {
    return (
      <section aria-labelledby="activity-title" className={sectionClass}>
        <div className="mx-auto max-w-390">
          <h2 id="activity-title" className="text-2xl font-extrabold">
            Activity
          </h2>
          <p className="mt-3 text-muted-foreground">
            The activity graph could not load.{' '}
            <a
              href={PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm font-bold text-foreground underline underline-offset-4"
            >
              See my activity on GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
        </div>
      </section>
    );
  }

  const { total, days } = contributions;

  // Empty cells before the first day, so every row is one weekday.
  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((offset + days.length) / 7);
  const columns = { gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` };

  return (
    <section aria-labelledby="activity-title" className={sectionClass}>
      <div className="mx-auto max-w-390">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2
            id="activity-title"
            className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xl font-semibold"
          >
            <span
              data-motion="count"
              data-count={total}
              className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-none font-black tracking-[-0.02em] text-pen"
            >
              {total.toLocaleString('en-US')}
            </span>
            contributions on GitHub in the last year
          </h2>

          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 font-bold underline underline-offset-[5px]"
          >
            See my GitHub
            <span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div
          role="img"
          aria-label={`${total.toLocaleString('en-US')} contributions on GitHub in the last year`}
          style={columns}
          data-motion="heat"
          className="mt-5 grid grid-flow-col grid-rows-[repeat(7,auto)] gap-[clamp(1px,0.22vw,4px)]"
        >
          {Array.from({ length: offset }, (_, index) => (
            <span key={`empty-${index}`} />
          ))}

          {days.map((day) => (
            <span
              key={day.date}
              title={describeDay(day)}
              className={`aspect-square rounded-[18%] ${levelClasses[day.level]}`}
            />
          ))}
        </div>

        <div
          aria-hidden="true"
          style={columns}
          className="mt-2.5 grid h-5 gap-[clamp(1px,0.22vw,4px)] text-[13px] text-muted-foreground sm:text-[15px]"
        >
          {getMonthLabels(days, offset).map((label) => (
            <span
              key={`${label.month}-${label.column}`}
              style={{ gridColumnStart: label.column + 1 }}
              className="row-start-1 whitespace-nowrap max-sm:even:hidden"
            >
              {label.month}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
