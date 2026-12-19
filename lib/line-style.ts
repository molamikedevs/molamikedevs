import type { CSSProperties } from 'react';

import type { LineTone } from '@/constants/index';

// Sets --line and --line-fg so children can use bg-(--line) and text-(--line-fg).
export function lineStyle(tone: LineTone | 'ink' | 'signal'): CSSProperties {
  if (tone === 'ink') {
    return {
      '--line': 'var(--foreground)',
      '--line-fg': 'var(--background)',
    } as CSSProperties;
  }

  if (tone === 'signal') {
    return {
      '--line': 'var(--signal)',
      '--line-fg': 'var(--background)',
    } as CSSProperties;
  }

  return {
    '--line': `var(--line-${tone})`,
    '--line-fg': `var(--line-${tone}-foreground)`,
  } as CSSProperties;
}
