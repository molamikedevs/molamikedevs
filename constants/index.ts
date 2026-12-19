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

type ProjectLink = {
  label: string;
  href: string;
  kind: 'primary' | 'secondary' | 'text';
};

export type LineTone = 'red' | 'blue' | 'amber';

export type Project = {
  id: string;
  name: string;
  kind: string;
  status: string;
  mapNote: string;
  tone: LineTone;
  description: string;
  decision: string;
  demoNote?: string;
  stops: string[];
  stack: string[];
  links: ProjectLink[];
  desktop: ProjectImage;
};

const ESTATLY_URL = 'https://estatly-three.vercel.app';

export const projects: Project[] = [
  {
    id: 'dersly',
    name: 'Dersly',
    kind: 'Learning platform',
    status: 'Live, 65 students',
    mapNote: '65 students',
    tone: 'red',
    description:
      'A learning platform I built for my English students. They sign in for homework and materials and take a placement test that sets their level. I manage students, groups and assignments from one place.',
    decision:
      'I teach 65 students on Dersly, so the demo never touches their data. It runs on sample data inside the app, and the demo links live only here, not on the Dersly sign-in page.',
    stops: [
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
      {
        label: 'Read the code',
        href: 'https://github.com/molamikedevs/dersly',
        kind: 'text',
      },
    ],
    desktop: {
      src: '/dersly.png',
      width: 2534,
      height: 1328,
      alt: "Dersly student home screen showing the next lesson and this week's homework",
    },
  },
  {
    id: 'estatly',
    name: 'Estatly',
    kind: 'Property management',
    status: 'Demo, 3 roles',
    mapNote: '3 roles',
    tone: 'blue',
    description:
      'An internal property management platform for real estate agencies, with three roles (admin, manager, agent), a property approval workflow, client and viewing management, and a live dashboard.',
    decision:
      'Every permission is enforced in Postgres with row-level security and triggers. Zod validates forms in the browser, and the database has the final say. Hiding a button is never the only guard.',
    demoNote: 'No signup. Pick admin, manager or agent on the sign-in page.',
    stops: ['Admin', 'Manager', 'Agent', 'Approvals', 'Viewings'],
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
        kind: 'text',
      },
    ],
    desktop: {
      src: '/estatly.png',
      width: 2423,
      height: 1410,
      alt: 'Estatly agency dashboard showing listings waiting for approval, upcoming viewings and totals for listings, offers, clients and viewings',
    },
  },
  {
    id: 'tinymoviez',
    name: 'TinyMoviez',
    kind: 'Movie dashboard',
    status: 'Live',
    mapNote: 'Live',
    tone: 'amber',
    description:
      'A movie dashboard built from scratch on a custom Vanilla JavaScript MVC architecture: pagination, bookmarks, recent search history and multi-level filtering, all through direct DOM manipulation.',
    decision:
      'I left out frameworks on purpose to show I can structure an app myself, with object-oriented models, views and controllers and no library doing that work for me.',
    stops: ['Search', 'Filters', 'Bookmarks', 'History', 'Pagination'],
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
        kind: 'text',
      },
    ],
    desktop: {
      src: '/tiny-movie.png',
      width: 2436,
      height: 1394,
      alt: 'TinyMoviez TV shows page showing a featured show, trending TV shows and a coming soon list',
    },
  },
];

type StackLine = {
  label: string;
  tone: LineTone | 'ink';
  skills: string[];
};

export const stackLines: StackLine[] = [
  {
    label: 'Frontend',
    tone: 'red',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'shadcn/ui',
      'TanStack Query',
      'React Hook Form',
    ],
  },
  {
    label: 'Backend',
    tone: 'blue',
    skills: ['Node.js', 'REST APIs', 'Zod', 'Appwrite'],
  },
  {
    label: 'Data',
    tone: 'amber',
    skills: ['PostgreSQL', 'Supabase', 'MongoDB'],
  },
  {
    label: 'Tools',
    tone: 'ink',
    skills: ['Git', 'GitHub', 'Vercel', 'pgAdmin', 'Vite', 'pnpm'],
  },
];
