'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type CopyButtonProps = {
  value: string;
  label: string;
};

type CopyStatus = 'idle' | 'copied' | 'failed';

// Copies `value` to the clipboard and confirms it for two seconds.
export default function CopyButton({ value, label }: CopyButtonProps) {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }

    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setStatus('idle'), 2000);
  }

  const text =
    status === 'copied'
      ? 'Copied'
      : status === 'failed'
        ? 'Could not copy'
        : label;
  const Icon = status === 'copied' ? Check : Copy;

  return (
    <button
      type="button"
      onClick={copyValue}
      className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-lg bg-white px-5 font-bold text-marker-foreground transition-transform active:scale-[0.97]"
    >
      <Icon aria-hidden="true" className="size-4" />
      <span aria-live="polite">{text}</span>
    </button>
  );
}
