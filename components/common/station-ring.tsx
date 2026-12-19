import { cn } from 'cn';

type StationRingProps = {
  centered?: boolean;
};

// Sits on the spine. scroll-motion.tsx adds .is-active as the reader passes it.
export default function StationRing({ centered = false }: StationRingProps) {
  return (
    <span
      aria-hidden="true"
      data-motion="ring"
      className={cn(
        'absolute left-[calc(var(--spine-x)_-_var(--line-pad)_-_var(--ring)/2)] z-10 size-(--ring) rounded-full border-[5px] border-foreground bg-background transition-[background-color,scale] duration-500 sm:border-[7px] [&.is-active]:scale-110 [&.is-active]:bg-(--line)',
        centered ? 'top-1/2 -translate-y-1/2' : 'top-1',
      )}
    />
  );
}
