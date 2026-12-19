'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

type TypedTextProps = {
  text: string;
  isStreaming: boolean;
  onType: () => void;
};

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

export default function TypedText({
  text,
  isStreaming,
  onType,
}: TypedTextProps) {
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reducedMotion || count >= text.length) return;

    const frame = requestAnimationFrame(() => {
      // Types faster when the stream runs ahead, so the reveal never lags far behind.
      const step = Math.max(1, Math.ceil((text.length - count) / 24));
      setCount(Math.min(text.length, count + step));
      onType();
    });

    return () => cancelAnimationFrame(frame);
  }, [count, text, reducedMotion, onType]);

  const shown = reducedMotion ? text : text.slice(0, count);
  const isTyping = isStreaming || shown.length < text.length;

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {shown}
        {isTyping && (
          <span className="ml-0.5 inline-block h-[1.1em] w-0.5 translate-y-[0.2em] animate-pulse rounded-full bg-line-blue" />
        )}
      </span>
    </>
  );
}
