// The thick line down the page. scroll-motion.tsx fills it as the reader scrolls.
export default function Spine() {
  return (
    <div
      aria-hidden="true"
      className="absolute top-0 bottom-48 left-[calc(var(--spine-x)_-_5px)] w-2.5 rounded-full bg-rail"
    >
      <span
        data-motion="spine"
        className="absolute inset-0 origin-top rounded-full bg-foreground"
      />
    </div>
  );
}
