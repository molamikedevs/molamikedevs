'use client';

import { cn } from 'cn';
import { ArrowUp, X } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import TypedText from '@/components/chat/typed-text';
import { useAssistantChat } from '@/components/chat/use-assistant-chat';

type ChatPanelProps = {
  id: string;
  isOpen: boolean;
  onClose: () => void;
};

const MAX_QUESTION_LENGTH = 500;
const TITLE_ID = 'assistant-title';

const PHONE_QUERY = '(max-width: 639.98px)';
const KEYBOARD_THRESHOLD = 120;

const FOCUSABLE =
  'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

const suggestions = [
  'What has Lamin built?',
  'Which technologies does he use?',
  'Is he open to work?',
];

const BUBBLE_IN =
  'motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-300';

function subscribeToPhone(onChange: () => void) {
  const query = window.matchMedia(PHONE_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function useIsPhone() {
  return useSyncExternalStore(
    subscribeToPhone,
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  );
}

export default function ChatPanel({ id, isOpen, onClose }: ChatPanelProps) {
  const { messages, status, error, sendMessage } = useAssistantChat();
  const [draft, setDraft] = useState('');
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const isPhone = useIsPhone();

  const isBusy = status !== 'idle';
  const latestId = messages.at(-1)?.id;

  const scrollToEnd = useCallback(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, []);

  // Move focus into the panel. On phones the sheet itself takes focus, so
  // the keyboard does not jump up before the visitor has read anything.
  useEffect(() => {
    if (!isOpen) return;
    if (isPhone) panel.current?.focus();
    else input.current?.focus();
  }, [isOpen, isPhone]);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isOpen, onClose]);

  // Larger screens: a click anywhere outside the panel closes it. The
  // buttons that open it are skipped so they do not reopen it straight away.
  useEffect(() => {
    if (!isOpen || isPhone) return;

    function closeOnOutsideClick(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Element) || panel.current?.contains(target))
        return;
      if (target.closest(`[aria-controls="${id}"]`)) return;
      onClose();
    }

    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () =>
      document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, [isOpen, isPhone, id, onClose]);

  useEffect(() => {
    scrollToEnd();
  }, [messages, error, scrollToEnd]);

  // Phones: size the sheet to the part of the screen the keyboard leaves
  // visible, so the input always sits just above the keyboard.
  useEffect(() => {
    const sheet = panel.current;
    const viewport = window.visualViewport;
    if (!isOpen || !isPhone || !sheet || !viewport) return;

    const fitToViewport = () => {
      const keyboardOpen =
        window.innerHeight - viewport.height > KEYBOARD_THRESHOLD;

      sheet.style.setProperty('--sheet-height', `${viewport.height}px`);
      sheet.style.setProperty('--sheet-top', `${viewport.offsetTop}px`);
      sheet.dataset.keyboard = keyboardOpen ? 'open' : 'closed';

      scrollToEnd();
    };

    fitToViewport();
    viewport.addEventListener('resize', fitToViewport);
    viewport.addEventListener('scroll', fitToViewport);

    return () => {
      viewport.removeEventListener('resize', fitToViewport);
      viewport.removeEventListener('scroll', fitToViewport);
    };
  }, [isOpen, isPhone, scrollToEnd]);

  // Phones: freeze the page behind the sheet and restore the scroll
  // position on close. Plain overflow: hidden is not enough on iOS.
  useEffect(() => {
    if (!isOpen || !isPhone) return;

    const { body } = document;
    const scrollY = window.scrollY;
    const previousStyle = body.getAttribute('style') ?? '';

    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.overflow = 'hidden';

    return () => {
      body.setAttribute('style', previousStyle);
      window.scrollTo(0, scrollY);
    };
  }, [isOpen, isPhone]);

  function submitQuestion(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isBusy || draft.trim() === '') return;
    sendMessage(draft);
    setDraft('');
  }

  // Phones: the sheet covers the page, so Tab stays inside it.
  function trapFocus(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!isPhone || event.key !== 'Tab' || !panel.current) return;

    const items = panel.current.querySelectorAll<HTMLElement>(FOCUSABLE);
    if (items.length === 0) return;

    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && (active === first || active === panel.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <div
      ref={panel}
      id={id}
      role="dialog"
      aria-modal={isPhone ? true : undefined}
      aria-labelledby={TITLE_ID}
      tabIndex={-1}
      onKeyDown={trapFocus}
      className={cn(
        'group/sheet fixed z-50 flex-col overflow-hidden bg-popover text-popover-foreground outline-none',
        'inset-x-0 top-0 h-[var(--sheet-height,100dvh)] translate-y-[var(--sheet-top,0px)] pt-[var(--safe-top)]',
        'sm:inset-x-auto sm:top-auto sm:right-5 sm:bottom-20 sm:h-[min(34rem,calc(100dvh-7rem))] sm:w-[24rem] sm:translate-y-0 sm:rounded-[26px] sm:pt-0 sm:shadow-[0_30px_70px_-24px_rgba(0,0,0,0.45)] sm:ring-1 sm:ring-rail',
        'motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-6 motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.32,0.72,0,1)] sm:motion-safe:slide-in-from-bottom-3 sm:motion-safe:duration-200',
        isOpen ? 'flex' : 'hidden',
      )}
    >
      <div className="flex items-center gap-3 py-3 pr-2 pl-5">
        <span
          aria-hidden="true"
          className="size-5 shrink-0 rounded-full border-[5px] border-foreground bg-line-blue"
        />
        <div className="min-w-0 flex-1">
          <h2 id={TITLE_ID} className="text-lg leading-6 font-extrabold">
            Information desk
          </h2>
          <p className="text-[13px] font-medium text-muted-foreground">
            Answers from my CV and this site
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close the assistant"
          className="grid size-11 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>

      <div
        aria-hidden="true"
        className="mx-5 h-1.5 rounded-full bg-line-blue"
      />

      <div
        ref={log}
        role="log"
        aria-live="polite"
        className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-5 py-5"
      >
        {messages.length === 0 && (
          <>
            <p className="text-[15px] leading-6 text-muted-foreground">
              Ask anything about my projects, skills or background. Pick a
              question to start.
            </p>

            <ul className="flex flex-col items-start gap-2">
              {suggestions.map((suggestion) => (
                <li key={suggestion}>
                  <button
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    disabled={isBusy}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full bg-chip py-2 pr-4 pl-3 text-left text-sm font-semibold transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span
                      aria-hidden="true"
                      className="size-3 shrink-0 rounded-full border-[3px] border-line-blue bg-popover"
                    />
                    {suggestion}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        {messages.map((message) =>
          message.role === 'user' ? (
            <p
              key={message.id}
              className={cn(
                'ml-10 self-end rounded-[20px] rounded-br-md bg-line-blue px-4 py-2.5 text-[15px] leading-6 break-words text-line-blue-foreground',
                BUBBLE_IN,
              )}
            >
              {message.content}
            </p>
          ) : (
            <p
              key={message.id}
              className={cn(
                'mr-8 self-start rounded-[20px] rounded-bl-md bg-chip px-4 py-2.5 text-[15px] leading-6 break-words whitespace-pre-wrap',
                BUBBLE_IN,
              )}
            >
              {message.content ? (
                <TypedText
                  text={message.content}
                  isStreaming={
                    status === 'streaming' && message.id === latestId
                  }
                  onType={scrollToEnd}
                />
              ) : (
                <span role="status" className="flex h-6 items-center gap-1.5">
                  <span className="sr-only">Thinking</span>
                  {[0, 150, 300].map((delay) => (
                    <span
                      key={delay}
                      aria-hidden="true"
                      style={{ animationDelay: `${delay}ms` }}
                      className="size-2 rounded-full bg-line-blue motion-safe:animate-bounce"
                    />
                  ))}
                </span>
              )}
            </p>
          ),
        )}

        {error && (
          <p role="alert" className="text-sm leading-6 text-destructive">
            {error}
          </p>
        )}
      </div>

      <form onSubmit={submitQuestion} className="px-3 pb-2">
        <div className="flex items-center gap-2 rounded-full bg-chip p-1.5 pl-4 focus-within:ring-3 focus-within:ring-line-blue">
          <input
            ref={input}
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={MAX_QUESTION_LENGTH}
            aria-label="Your question"
            placeholder="Type a question"
            autoComplete="off"
            enterKeyHint="send"
            className="h-10 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-[15px]"
          />

          <button
            type="submit"
            disabled={isBusy || draft.trim() === ''}
            aria-label="Send question"
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-line-blue text-line-blue-foreground transition-opacity disabled:cursor-not-allowed disabled:opacity-40 sm:size-10"
          >
            <ArrowUp aria-hidden="true" className="size-4" />
          </button>
        </div>
      </form>

      {/* The home indicator gap only matters while the keyboard is down. */}
      <p className="px-5 pb-[calc(0.625rem+var(--safe-bottom))] text-[11px] leading-4 text-muted-foreground group-data-[keyboard=open]/sheet:pb-2.5 sm:pb-3">
        AI answers can be wrong. My CV is the reference.
      </p>
    </div>
  );
}
