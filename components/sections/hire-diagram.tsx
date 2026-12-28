import type { CSSProperties } from 'react';

import { LOCATION } from '@/lib/location';

const words = [
  { text: '(You)', x: 2, y: 17, size: 12.5 },
  { text: 'hire', x: 45, y: 17, size: 12.5 },
  { text: 'me', x: 78, y: 17, size: 12.5 },
  { text: 'in', x: 56, y: 21.4, size: 5.4, rotate: 58.8 },
  { text: LOCATION.destination, x: 66, y: 33, size: 8, isMarked: true },
];

const lines = ['M0 17H100', 'M42.5 2V22', 'M75.5 4V17', 'M52 17L62 33.5H95'];

// "Hire me in Dubai" as a sentence diagram. In a command the subject is an
// unspoken "you", which is why it is in brackets.
export default function HireDiagram() {
  return (
    <div
      aria-hidden="true"
      data-motion="hire"
      className="diagram aspect-[100/37] text-white"
    >
      <svg viewBox="0 0 100 37" className="diagram-svg" strokeWidth={0.5}>
        {lines.map((path) => (
          <path key={path} className="diagram-line" pathLength={1} d={path} />
        ))}
      </svg>

      {words.map((word) => (
        <span
          key={word.text}
          className={word.isMarked ? 'diagram-word is-marked' : 'diagram-word'}
          style={
            {
              '--x': word.x,
              '--y': word.y,
              '--size': word.size,
              '--rotate': word.rotate ?? 0,
            } as CSSProperties
          }
        >
          {word.text}
        </span>
      ))}
    </div>
  );
}
