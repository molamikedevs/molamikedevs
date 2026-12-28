import { useCallback, useEffect, useRef } from 'react';

export type TourStep<Value> = { at: number; value: Value };

// Steps through `steps` once, `at` milliseconds after the element scrolls into
// view. Returns a function that stops it, for when the visitor takes over.
// With reduced motion it goes straight to the last step.
export function useTour<Value>(
  target: React.RefObject<Element | null>,
  steps: TourStep<Value>[],
  onStep: (value: Value) => void,
) {
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const stop = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  useEffect(() => {
    const element = target.current;
    const lastStep = steps.at(-1);
    if (!element || !lastStep) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onStep(lastStep.value);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timers.current = steps.map((step) =>
          setTimeout(() => onStep(step.value), step.at),
        );
      },
      { rootMargin: '0px 0px -25% 0px' },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      stop();
    };
  }, [target, steps, onStep, stop]);

  return stop;
}
