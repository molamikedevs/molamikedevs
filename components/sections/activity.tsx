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

const cardClass =
  'flex min-w-0 flex-col gap-5 rounded-[26px] bg-card p-5 sm:p-8';

export default async function Activity() {
  const contributions = await getContributions(GITHUB_USERNAME);

  if (!contributions) {
    return (
      <article aria-labelledby="activity-title" className={cardClass}>
        <h3 id="activity-title" className="text-2xl font-extrabold">
          Activity
        </h3>
        <p className="text-[15px] leading-7 text-muted-foreground">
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
      </article>
    );
  }

  const { total, days } = contributions;

  // Empty cells before the first day, so every row is one weekday.
  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((offset + days.length) / 7);
  const columns = { gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` };

  return (
    <article aria-labelledby="activity-title" className={cardClass}>
      <div className="flex items-end justify-between gap-4">
        <h3 id="activity-title" className="flex flex-col">
          <span
            data-motion="count"
            data-count={total}
            className="text-[clamp(3.5rem,8vw,6rem)] leading-[0.9] font-extrabold tracking-[-0.04em] tabular-nums"
          >
            {total.toLocaleString('en-US')}
          </span>
          <span className="mt-2 text-[15px] font-semibold text-muted-foreground">
            contributions on GitHub in the last year
          </span>
        </h3>

        <a
          href={PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full text-[15px] font-bold underline underline-offset-4"
        >
          GitHub
          <span className="sr-only"> (opens in a new tab)</span>
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>

      <div className="mt-auto">
        <div
          aria-hidden="true"
          style={columns}
          className="mb-1.5 grid h-4 gap-px text-[10px] font-semibold text-muted-foreground sm:gap-0.5"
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

        <div
          role="img"
          aria-label={`${total.toLocaleString('en-US')} contributions on GitHub in the last year`}
          style={columns}
          data-motion="heat"
          className="grid grid-flow-col grid-rows-[repeat(7,auto)] gap-px sm:gap-0.5"
        >
          {Array.from({ length: offset }, (_, index) => (
            <span key={`empty-${index}`} />
          ))}

          {days.map((day) => (
            <span
              key={day.date}
              title={describeDay(day)}
              className={`aspect-square rounded-[2px] ${levelClasses[day.level]}`}
            />
          ))}
        </div>
      </div>
    </article>
  );
}
