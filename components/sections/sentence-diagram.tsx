'use client';

import { cn } from 'cn';
import { useRef, useState } from 'react';

import { useTour, type TourStep } from '@/components/common/use-tour';
import SentenceStage from '@/components/sections/sentence-stage';
import {
  narrowLayout,
  wideLayout,
  wordNotes,
  type WordId,
} from '@/constants/sentence';

type SentenceDiagramProps = {
  // Server-rendered blocks that sit around the diagram.
  intro: React.ReactNode;
  actions: React.ReactNode;
};

type View = { isDiagram: boolean; word: WordId | null };

// The sentence is written, breaks apart into the diagram, then the marker
// walks from "teach" to "build" to "software".
const introSteps: TourStep<View>[] = [
  { at: 2300, value: { isDiagram: true, word: null } },
  { at: 4700, value: { isDiagram: true, word: 'teach' } },
  { at: 6200, value: { isDiagram: true, word: 'build' } },
  { at: 7700, value: { isDiagram: true, word: 'software' } },
];

export default function SentenceDiagram({
  intro,
  actions,
}: SentenceDiagramProps) {
  const container = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>({ isDiagram: false, word: null });
  const stopTour = useTour(container, introSteps, setView);
  const note = wordNotes[view.word ?? 'software'];

  function pickWord(word: WordId) {
    stopTour();
    setView({ isDiagram: true, word });
  }

  function toggleView() {
    stopTour();
    setView((current) => ({ ...current, isDiagram: !current.isDiagram }));
  }

  return (
    <div ref={container}>
      <div className="relative">
        <SentenceStage
          layout={wideLayout}
          isDiagram={view.isDiagram}
          markedWord={view.word}
          onPickWord={pickWord}
          className="max-sm:hidden"
        />
        <SentenceStage
          layout={narrowLayout}
          isDiagram={view.isDiagram}
          markedWord={view.word}
          onPickWord={pickWord}
          className="sm:hidden"
        />

        <div className="max-lg:mt-7 lg:absolute lg:top-0 lg:left-[72%] lg:w-[28%]">
          {intro}
        </div>

        <div
          aria-live="polite"
          className={cn(
            'transition-opacity delay-1000 duration-400 max-lg:mt-7 lg:absolute lg:bottom-0 lg:left-0 lg:w-[33%]',
            !view.isDiagram && 'opacity-0 delay-0',
          )}
        >
          <p className="text-[1.375rem] leading-tight font-extrabold">
            {note.title}
          </p>
          <p className="mt-1.5 max-w-[38ch] text-muted-foreground">
            {note.text}
          </p>
          <p className="mt-3 text-[15px] font-semibold text-pen">
            Press another word to read about it.
          </p>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3 lg:mt-9">
        {actions}
        <button
          type="button"
          onClick={toggleView}
          className="inline-flex min-h-12 cursor-pointer items-center rounded-lg px-3 font-bold underline decoration-2 underline-offset-[5px]"
        >
          {view.isDiagram ? 'Write it as a sentence' : 'Diagram the sentence'}
        </button>
      </div>
    </div>
  );
}
