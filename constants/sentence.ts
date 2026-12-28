export type WordId = 'me' | 'teach' | 'build' | 'software' | 'students';

type Note = { title: string; text: string };

// What the visitor reads when they press a word in the hero diagram.
export const wordNotes: Record<WordId, Note> = {
  me: {
    title: 'Lamin Foday',
    text: 'Self-taught software engineer. I work under the name Molamike Devs.',
  },
  teach: {
    title: '65 students',
    text: 'I teach English online and in person, and manage students, groups and assignments on my own platform.',
  },
  build: {
    title: 'Full stack',
    text: 'React, Next.js and TypeScript on the screen. Supabase and PostgreSQL behind it.',
  },
  software: {
    title: 'Three projects',
    text: 'Dersly for my students, Estatly for property agencies, and TinyMoviez in plain JavaScript.',
  },
  students: {
    title: 'Real users',
    text: 'They sign in to Dersly for homework, materials and a placement test that sets their level.',
  },
};

// Every number is a percentage of the diagram's width.
// `diagram` is where a word sits on its line, `sentence` is where it sits when
// the words are read as plain text. x is the left edge, y is the baseline box.
type Placement = { x: number; y: number; size: number };

export type DiagramWord = {
  text: string;
  id?: WordId;
  diagram: Placement & { rotate?: number };
  sentence: Placement;
  // Only shown in one of the two views.
  only?: 'diagram' | 'sentence';
};

export type DiagramLayout = {
  height: number;
  strokeWidth: number;
  lines: string[];
  dottedLines: string[];
  dots: string;
  words: DiagramWord[];
};

export const wideLayout: DiagramLayout = {
  height: 47,
  strokeWidth: 0.42,
  lines: [
    'M0 9.5H66',
    'M8 1.5V12.5',
    'M32.6 2V9.5',
    'M0 24H94.5',
    'M8 16V27',
    'M32.4 16.5V24',
    'M37 24L42.5 33',
    'M47 36.5H92',
    'M73.8 30.5V39',
    'M52 36.5L57.5 45.5',
    'M79.5 36.5L85 45.5H98.5',
  ],
  dottedLines: ['M20 10.4V17', 'M94.5 25V41.4'],
  dots: '.1 1.1',
  words: [
    {
      text: 'I',
      diagram: { x: 2.2, y: 9.5, size: 7 },
      sentence: { x: 0, y: 9.3, size: 7 },
    },
    {
      text: 'teach',
      id: 'teach',
      diagram: { x: 10, y: 9.5, size: 7 },
      sentence: { x: 5.5, y: 9.3, size: 7 },
    },
    {
      text: 'English',
      diagram: { x: 34.6, y: 9.5, size: 7 },
      sentence: { x: 27.9, y: 9.3, size: 7 },
    },
    {
      text: ',',
      only: 'sentence',
      diagram: { x: 63.5, y: 9.5, size: 7 },
      sentence: { x: 56.8, y: 9.3, size: 7 },
    },
    {
      text: 'and',
      diagram: { x: 21.3, y: 15, size: 3 },
      sentence: { x: 0, y: 19, size: 7 },
    },
    {
      text: 'I',
      id: 'me',
      diagram: { x: 2.2, y: 24, size: 7 },
      sentence: { x: 16.3, y: 19, size: 7 },
    },
    {
      text: 'build',
      id: 'build',
      diagram: { x: 10, y: 24, size: 7 },
      sentence: { x: 21.7, y: 19, size: 7 },
    },
    {
      text: 'the',
      diagram: { x: 39.2, y: 26.3, size: 3, rotate: 58.6 },
      sentence: { x: 43.6, y: 19, size: 7 },
    },
    {
      text: 'software',
      id: 'software',
      diagram: { x: 34.6, y: 24, size: 7 },
      sentence: { x: 0, y: 28.7, size: 7 },
    },
    {
      text: 'my',
      diagram: { x: 54.2, y: 38.7, size: 3, rotate: 58.6 },
      sentence: { x: 34.9, y: 28.7, size: 7 },
    },
    {
      text: 'students',
      id: 'students',
      diagram: { x: 49, y: 36.5, size: 5 },
      sentence: { x: 0, y: 38.4, size: 7 },
    },
    {
      text: 'learn',
      diagram: { x: 75.6, y: 36.5, size: 5 },
      sentence: { x: 34.2, y: 38.4, size: 7 },
    },
    {
      text: 'on',
      diagram: { x: 81.7, y: 38.8, size: 3, rotate: 58.6 },
      sentence: { x: 56.6, y: 38.4, size: 7 },
    },
    {
      text: '.',
      only: 'sentence',
      diagram: { x: 65.9, y: 38.4, size: 7 },
      sentence: { x: 65.9, y: 38.4, size: 7 },
    },
    {
      text: '(that)',
      only: 'diagram',
      diagram: { x: 88.4, y: 45.2, size: 3 },
      sentence: { x: 88.4, y: 45.2, size: 3 },
    },
  ],
};

export const narrowLayout: DiagramLayout = {
  height: 84,
  strokeWidth: 0.8,
  lines: [
    'M0 14H92',
    'M8.9 2V18',
    'M43.7 3V14',
    'M0 42H98.5',
    'M8.9 30V46',
    'M43 31V42',
    'M50 42L58 55',
    'M23 68H96',
    'M67.4 58V72',
    'M31 68L39 81',
    'M70 68L78 81H99',
  ],
  dottedLines: ['M25 16V30', 'M98.5 44V75'],
  dots: '.1 2',
  words: [
    {
      text: 'I',
      diagram: { x: 1.6, y: 14, size: 10.5 },
      sentence: { x: 0, y: 20, size: 10.5 },
    },
    {
      text: 'teach',
      id: 'teach',
      diagram: { x: 11, y: 14, size: 10.5 },
      sentence: { x: 8.2, y: 20, size: 10.5 },
    },
    {
      text: 'English',
      diagram: { x: 45.8, y: 14, size: 10.5 },
      sentence: { x: 41.7, y: 20, size: 10.5 },
    },
    {
      text: ',',
      only: 'sentence',
      diagram: { x: 89, y: 14, size: 10.5 },
      sentence: { x: 85, y: 20, size: 10.5 },
    },
    {
      text: 'and',
      diagram: { x: 27.4, y: 26, size: 5 },
      sentence: { x: 0, y: 35, size: 10.5 },
    },
    {
      text: 'I',
      id: 'me',
      diagram: { x: 1.6, y: 42, size: 10.5 },
      sentence: { x: 24.4, y: 35, size: 10.5 },
    },
    {
      text: 'build',
      id: 'build',
      diagram: { x: 11, y: 42, size: 10.5 },
      sentence: { x: 32.6, y: 35, size: 10.5 },
    },
    {
      text: 'the',
      diagram: { x: 52.6, y: 44.2, size: 5, rotate: 58.4 },
      sentence: { x: 65.4, y: 35, size: 10.5 },
    },
    {
      text: 'software',
      id: 'software',
      diagram: { x: 45.2, y: 42, size: 10.5 },
      sentence: { x: 0, y: 50, size: 10.5 },
    },
    {
      text: 'my',
      diagram: { x: 34, y: 70.4, size: 5, rotate: 58.4 },
      sentence: { x: 52.3, y: 50, size: 10.5 },
    },
    {
      text: 'students',
      id: 'students',
      diagram: { x: 26, y: 68, size: 8.5 },
      sentence: { x: 0, y: 65, size: 10.5 },
    },
    {
      text: 'learn',
      diagram: { x: 69.8, y: 68, size: 8.5 },
      sentence: { x: 51.3, y: 65, size: 10.5 },
    },
    {
      text: 'on',
      diagram: { x: 72.8, y: 70.6, size: 5, rotate: 58.4 },
      sentence: { x: 84.9, y: 65, size: 10.5 },
    },
    {
      text: '(that)',
      only: 'diagram',
      diagram: { x: 84, y: 80.4, size: 4.4 },
      sentence: { x: 84, y: 80.4, size: 4.4 },
    },
  ],
};
