import StationHeading from '@/components/common/station-heading';
import { stackLines } from '@/constants/index';
import { lineStyle } from '@/lib/line-style';

export default function Network() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      style={lineStyle('blue')}
      className="scroll-mt-24 pt-[clamp(4.5rem,9vw,7.5rem)]"
    >
      <StationHeading
        id="stack-title"
        kicker="The network"
        title="What I build with."
      />

      <div className="mt-8 flex flex-col gap-8">
        {stackLines.map((line) => (
          <div
            key={line.label}
            data-motion="track-line"
            style={lineStyle(line.tone)}
          >
            <h3 className="flex items-center gap-2.5 text-lg font-extrabold">
              <span
                aria-hidden="true"
                className="size-4 rounded-full bg-(--line)"
              />
              {line.label}
            </h3>

            <ul className="mt-3.5 flex flex-wrap gap-y-4">
              {line.skills.map((skill) => (
                <li
                  key={skill}
                  className="relative pt-9 pr-5 text-[15px] font-semibold whitespace-nowrap"
                >
                  <span
                    aria-hidden="true"
                    data-motion="track"
                    className="absolute inset-x-0 top-2.5 h-2 origin-left bg-(--line)"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-0.5 left-0 size-[1.375rem] rounded-full border-[5px] border-foreground bg-background"
                  />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
