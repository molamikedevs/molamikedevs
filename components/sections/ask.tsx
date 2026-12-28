'use client';

import { cn } from 'cn';
import { useState } from 'react';

import AskAiButton from '@/components/chat/ask-ai-button';
import TypedText from '@/components/chat/typed-text';
import { questions } from '@/constants/questions';

function ignoreTyping() {}

export default function Ask() {
  const [selected, setSelected] = useState(0);

  return (
    <section
      id="ask"
      aria-labelledby="ask-title"
      className="gutter relative bg-marker py-[clamp(3rem,6vw,6rem)] text-marker-foreground"
    >
      <div className="mx-auto grid max-w-390 gap-x-[clamp(2rem,6vw,6.875rem)] gap-y-9 lg:grid-cols-2">
        <div>
          <h2
            id="ask-title"
            className="font-serif text-[clamp(2.0625rem,4vw,4rem)] leading-[1.02] font-extrabold tracking-[-0.02em]"
          >
            Ask about my work
          </h2>

          <ul className="mt-6">
            {questions.map((item, index) => (
              <li key={item.question}>
                <button
                  type="button"
                  onClick={() => setSelected(index)}
                  aria-pressed={index === selected}
                  className={cn(
                    'block min-h-14 w-full cursor-pointer border-t-2 border-marker-foreground py-3.5 text-left text-[1.1875rem] font-medium',
                    index === selected && 'font-extrabold',
                  )}
                >
                  {item.question}
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <AskAiButton className="h-12 rounded-lg bg-marker-foreground text-marker hover:bg-marker-foreground/85" />
            <p className="max-w-[34ch]">
              For anything else, ask the assistant. It answers from this site
              and my CV.
            </p>
          </div>
        </div>

        <p
          aria-live="polite"
          className="min-h-[7.2em] font-serif text-[clamp(1.5625rem,2.7vw,2.625rem)] leading-[1.32] font-semibold tracking-[-0.012em]"
        >
          <TypedText
            key={selected}
            text={questions[selected].answer}
            isStreaming={false}
            onType={ignoreTyping}
          />
        </p>
      </div>
    </section>
  );
}
