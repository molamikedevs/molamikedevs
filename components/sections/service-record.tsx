import StationHeading from '@/components/common/station-heading';
import Activity from '@/components/sections/activity';
import InfoDesk from '@/components/sections/info-desk';
import { lineStyle } from '@/lib/line-style';

export default function ServiceRecord() {
  return (
    <section
      aria-labelledby="record-title"
      style={lineStyle('signal')}
      className="pt-[clamp(4.5rem,9vw,7.5rem)]"
    >
      <StationHeading
        id="record-title"
        kicker="Service record"
        title="Shipping every week."
      />

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Activity />
        <InfoDesk />
      </div>
    </section>
  );
}
