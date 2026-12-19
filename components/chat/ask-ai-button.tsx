'use client';

import { cn } from 'cn';
import { MessageCircle } from 'lucide-react';

// Fired on window to open the assistant from anywhere on the page.
export const OPEN_ASSISTANT_EVENT = 'assistant:open';

type AskAiButtonProps = {
  className?: string;
  iconOnly?: boolean;
};

export default function AskAiButton({
  className,
  iconOnly = false,
}: AskAiButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_ASSISTANT_EVENT))}
      aria-haspopup="dialog"
      aria-controls="assistant-panel"
      aria-label={iconOnly ? 'Ask AI about my work' : undefined}
      className={cn(
        'inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-card text-[15px] font-bold transition-colors hover:bg-accent',
        iconOnly ? 'w-11' : 'px-5',
        className,
      )}
    >
      <MessageCircle aria-hidden="true" className="size-4" />
      {!iconOnly && 'Ask AI'}
    </button>
  );
}
