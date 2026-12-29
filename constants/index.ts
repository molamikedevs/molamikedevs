import { siteConfig } from '@/config/site';

export const links = [
  { label: 'GitHub', href: siteConfig.links.github },
  { label: 'LinkedIn', href: siteConfig.links.linkedin },
  { label: 'Email', href: `mailto:${siteConfig.email}` },
  ...(siteConfig.cv.available
    ? [{ label: 'CV', href: siteConfig.cv.path }]
    : []),
];

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type ProjectLink = {
  label: string;
  href: string;
  kind: 'primary' | 'secondary';
};

export type ProjectId = 'dersly' | 'estatly' | 'tinymoviez';

export type Project = {
  id: ProjectId;
  name: string;
  description: string;
  decision: string;
  demoNote?: string;
  codeNote?: string;
  features: string[];
  stack: string[];
  links: ProjectLink[];
  image: ProjectImage;
};

const ESTATLY_URL = 'https://estatly-three.vercel.app';

export const DERSLY_STUDENTS = 65;

export const dersly: Project = {
  id: 'dersly',
  name: 'Dersly',
  description:
    'A learning platform I built for my English students. They sign in for homework and materials and take a placement test that sets their level. I manage students, groups and assignments from one place.',
  decision:
    'The demo never touches student data. It runs on sample data inside the app, and the demo links live only here, not on the Dersly sign-in page.',
  codeNote: 'Real students use Dersly, so the code stays private.',
  features: [
    'Level test',
    'Homework',
    'Monthly quiz',
    '8-lesson packages',
    'Chat',
  ],
  stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
  links: [
    {
      label: 'View teacher demo',
      href: 'https://dersly.pro/demo/teacher',
      kind: 'primary',
    },
    {
      label: 'View student demo',
      href: 'https://dersly.pro/demo/student',
      kind: 'secondary',
    },
  ],
  image: {
    src: '/dersly.webp',
    width: 2880,
    height: 1372,
    alt: 'Dersly student home page, drawn like an exercise book, with a lesson that has started, the next topic and the level test',
  },
};

export const estatly: Project = {
  id: 'estatly',
  name: 'Estatly',
  description:
    'An internal property management platform for real estate agencies, with three roles (admin, manager, agent), a property approval workflow, client and viewing management, and a live dashboard.',
  decision:
    'The rules that protect the data live in Postgres, as row-level security and triggers. Deleting a listing, for example, is blocked by the database, not only by a hidden button.',
  demoNote: 'No signup. Pick admin, manager or agent on the sign-in page.',
  features: ['Admin', 'Manager', 'Agent', 'Approvals', 'Viewings'],
  stack: ['React', 'TypeScript', 'Vite', 'Supabase', 'TanStack Query', 'Zod'],
  links: [
    {
      label: 'Try the demo',
      href: `${ESTATLY_URL}/login`,
      kind: 'primary',
    },
    {
      label: 'Read the code',
      href: 'https://github.com/molamikedevs/estatly',
      kind: 'secondary',
    },
  ],
  image: {
    src: '/estatly.webp',
    width: 2856,
    height: 1620,
    alt: 'Estatly page for today, led by a photo of the next home to view, with later viewings beside it and three homes waiting for approval below',
  },
};

export const estatlyListings: ProjectImage = {
  src: '/estatly-properties.webp',
  width: 2856,
  height: 1676,
  alt: 'Estatly property list with large photos, prices, a search box and filters for rent and sale',
};

export const tinymoviez: Project = {
  id: 'tinymoviez',
  name: 'TinyMoviez',
  description:
    'A movie dashboard built from scratch on a custom Vanilla JavaScript MVC architecture: pagination, bookmarks, recent search history and multi-level filtering, all through direct DOM manipulation.',
  decision:
    'I left out frameworks on purpose to show I can structure an app myself, with object-oriented models, views and controllers and no library doing that work for me.',
  features: ['Search', 'Filters', 'Bookmarks', 'History', 'Pagination'],
  stack: ['Vanilla JavaScript', 'OOP', 'MVC Architecture', 'TMDB API'],
  links: [
    {
      label: 'Open the live app',
      href: 'https://tiny-moviez-five.vercel.app',
      kind: 'primary',
    },
    {
      label: 'Read the code',
      href: 'https://github.com/molamikedevs/tiny-moviez',
      kind: 'secondary',
    },
  ],
  image: {
    src: '/tiny-movie.png',
    width: 2436,
    height: 1394,
    alt: 'TinyMoviez TV shows page showing a featured show, trending TV shows and a coming soon list',
  },
};

export const projects: Project[] = [dersly, estatly, tinymoviez];

export type EstatlyRole = 'Admin' | 'Manager' | 'Agent';

export const estatlyRoles: EstatlyRole[] = ['Admin', 'Manager', 'Agent'];

// Mirrors src/lib/permissions.ts in the Estatly repo.
export const estatlyPermissions: { action: string; roles: EstatlyRole[] }[] = [
  { action: 'Add a listing', roles: ['Admin', 'Manager', 'Agent'] },
  { action: 'Edit any listing', roles: ['Admin', 'Manager'] },
  { action: 'See every client', roles: ['Admin', 'Manager'] },
  { action: 'Delete a listing', roles: ['Admin'] },
  { action: 'Manage agents', roles: ['Admin'] },
  { action: 'Change agency settings', roles: ['Admin'] },
];

type StackGroup = {
  label: string;
  skills: { name: string; usedIn: ProjectId[] }[];
};

export const stackGroups: StackGroup[] = [
  {
    label: 'Frontend',
    skills: [
      { name: 'React', usedIn: ['estatly'] },
      { name: 'Next.js', usedIn: ['dersly'] },
      { name: 'TypeScript', usedIn: ['dersly', 'estatly'] },
      { name: 'JavaScript', usedIn: ['tinymoviez'] },
      { name: 'Tailwind CSS', usedIn: ['dersly', 'estatly'] },
      { name: 'shadcn/ui', usedIn: ['dersly', 'estatly'] },
      { name: 'TanStack Query', usedIn: ['estatly'] },
      { name: 'React Hook Form', usedIn: ['estatly'] },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Node.js', usedIn: [] },
      { name: 'REST APIs', usedIn: ['tinymoviez'] },
      { name: 'Zod', usedIn: ['estatly'] },
      { name: 'Appwrite', usedIn: [] },
    ],
  },
  {
    label: 'Data',
    skills: [
      { name: 'PostgreSQL', usedIn: ['dersly', 'estatly'] },
      { name: 'Supabase', usedIn: ['dersly', 'estatly'] },
      { name: 'MongoDB', usedIn: [] },
    ],
  },
  {
    label: 'Tools',
    skills: [
      { name: 'Git', usedIn: ['dersly', 'estatly', 'tinymoviez'] },
      { name: 'GitHub', usedIn: ['dersly', 'estatly', 'tinymoviez'] },
      { name: 'Vercel', usedIn: ['dersly', 'estatly', 'tinymoviez'] },
      { name: 'pgAdmin', usedIn: [] },
      { name: 'Vite', usedIn: ['estatly'] },
      { name: 'pnpm', usedIn: ['estatly'] },
    ],
  },
];
