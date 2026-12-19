import StationRing from '@/components/common/station-ring';

type StationHeadingProps = {
  id: string;
  kicker: string;
  title: string;
};

export default function StationHeading({
  id,
  kicker,
  title,
}: StationHeadingProps) {
  return (
    <div className="relative">
      <StationRing />
      <p className="text-[15px] font-bold text-muted-foreground">{kicker}</p>
      <h2
        id={id}
        data-motion="words"
        className="mt-1.5 text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.04] font-extrabold tracking-[-0.025em]"
      >
        {title}
      </h2>
    </div>
  );
}
