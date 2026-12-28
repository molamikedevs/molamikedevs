import { cn } from 'cn';
import type { CSSProperties } from 'react';

import type { DiagramLayout, DiagramWord, WordId } from '@/constants/sentence';

type SentenceStageProps = {
  layout: DiagramLayout;
  isDiagram: boolean;
  markedWord: WordId | null;
  onPickWord: (word: WordId) => void;
  className?: string;
};

function wordStyle(word: DiagramWord, order: number) {
  return {
    '--x': word.diagram.x,
    '--y': word.diagram.y,
    '--size': word.diagram.size,
    '--rotate': word.diagram.rotate ?? 0,
    '--sentence-x': word.sentence.x,
    '--sentence-y': word.sentence.y,
    '--sentence-size': word.sentence.size,
    '--order': order,
  } as CSSProperties;
}

// The hero sentence at one screen size. The words move between the plain
// sentence and the diagram in CSS, see `diagram-word` in globals.css.
export default function SentenceStage({
  layout,
  isDiagram,
  markedWord,
  onPickWord,
  className,
}: SentenceStageProps) {
  return (
    <div
      className={cn('diagram', !isDiagram && 'is-sentence', className)}
      style={{ aspectRatio: `100 / ${layout.height}` }}
    >
      <svg
        viewBox={`0 0 100 ${layout.height}`}
        aria-hidden="true"
        className="diagram-svg"
        strokeWidth={layout.strokeWidth}
      >
        {layout.lines.map((path) => (
          <path key={path} className="diagram-line" pathLength={1} d={path} />
        ))}
        {layout.dottedLines.map((path) => (
          <path
            key={path}
            className="diagram-dots"
            strokeDasharray={layout.dots}
            d={path}
          />
        ))}
      </svg>

      {layout.words.map((word, order) => {
        const isHidden =
          word.only === (isDiagram ? 'sentence' : 'diagram') && 'opacity-0';
        const { id } = word;

        if (!id) {
          return (
            <span
              key={order}
              aria-hidden="true"
              style={wordStyle(word, order)}
              className={cn(
                'diagram-word',
                word.only === 'diagram'
                  ? 'text-muted-foreground'
                  : 'write-in text-foreground',
                isHidden,
              )}
            >
              {word.text}
            </span>
          );
        }

        return (
          <button
            key={order}
            type="button"
            onClick={() => onPickWord(id)}
            aria-pressed={markedWord === id}
            style={wordStyle(word, order)}
            className={cn(
              'diagram-word write-in cursor-pointer text-foreground hover:text-pen',
              isDiagram && markedWord === id && 'is-marked',
            )}
          >
            {word.text}
          </button>
        );
      })}
    </div>
  );
}
