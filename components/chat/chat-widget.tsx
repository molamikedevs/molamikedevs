'use client';

import { X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import ChatPanel from '@/components/chat/chat-panel';
import { OPEN_ASSISTANT_EVENT } from './ask-ai-button';

const PANEL_ID = 'assistant-panel';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  // Whatever opened the panel gets focus back when it closes.
  const opener = useRef<HTMLElement | null>(null);

  const openPanel = useCallback(() => {
    opener.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : launcher.current;
    setIsOpen(true);
  }, []);

  const closePanel = useCallback(() => {
    setIsOpen(false);
    (opener.current ?? launcher.current)?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    window.addEventListener(OPEN_ASSISTANT_EVENT, openPanel);
    return () => window.removeEventListener(OPEN_ASSISTANT_EVENT, openPanel);
  }, [openPanel]);

  return (
    <>
      <ChatPanel id={PANEL_ID} isOpen={isOpen} onClose={closePanel} />

      {/* Larger screens only. Phones open the assistant from the header. */}
      <button
        ref={launcher}
        type="button"
        onClick={isOpen ? closePanel : openPanel}
        aria-expanded={isOpen}
        aria-controls={PANEL_ID}
        className="fixed right-5 bottom-5 z-50 hidden h-12 cursor-pointer items-center gap-2.5 rounded-full bg-marker pr-5 pl-4 text-[15px] font-bold text-marker-foreground ring-2 ring-marker-foreground shadow-[0_14px_34px_-12px_rgba(0,0,0,0.5)] transition-transform hover:-translate-y-0.5 sm:inline-flex"
      >
        {isOpen ? (
          <X aria-hidden="true" className="size-4" />
        ) : (
          <span
            aria-hidden="true"
            className="size-3.5 rounded-full border-[3px] border-marker-foreground bg-pen"
          />
        )}
        {isOpen ? 'Close' : 'Ask AI'}
      </button>
    </>
  );
}
