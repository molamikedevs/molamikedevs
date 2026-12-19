import type { Metadata, Viewport } from 'next';

import { LOCATION } from '@/lib/location';

export const siteConfig = {
  name: 'Molamike Devs',
  person: 'Lamin Foday',
  shortName: 'molamike',
  role: 'Software Engineer',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://molamikedevs.com',
  description:
    'Lamin Foday is a software engineer in Baku, moving to Dubai in January 2027. He builds full-stack web apps with Next.js, TypeScript, Supabase and PostgreSQL.',
  email: 'molamikedevs@gmail.com',
  location: {
    label: LOCATION.label,
    city: 'Baku',
    countryCode: 'AZ',
  },
  availability: {
    open: true,
    label: 'Open to junior roles',
  },
  links: {
    github: 'https://github.com/molamikedevs',
    linkedin: 'https://www.linkedin.com/in/molamikedevs',
  },
  cv: {
    path: '/Lamin-Foday-CV.pdf',
    available: true,
  },
  // Browser bar colors. Must match --background in globals.css for each theme.
  themeColors: {
    light: '#ffffff',
    dark: '#0e1116',
  },
} as const;

const title = `${siteConfig.person} | ${siteConfig.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.person, url: siteConfig.url }],
  creator: siteConfig.person,
  publisher: siteConfig.name,
  referrer: 'origin-when-cross-origin',
  keywords: [
    'Software Engineer',
    'Junior Software Engineer',
    'Full-stack Developer',
    'React',
    'Next.js',
    'TypeScript',
    'Supabase',
    'PostgreSQL',
    'Junior Software Engineer Dubai',
    'Baku',
    siteConfig.name,
    siteConfig.person,
  ],

  alternates: {
    canonical: 'https://molamikedevs.com',
  },

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // The preview image comes from app/opengraph-image.tsx and app/twitter-image.tsx.
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: 'https://molamikedevs.com',
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
    firstName: 'Lamin',
    lastName: 'Foday',
    username: siteConfig.shortName,
  },

  twitter: {
    card: 'summary_large_image',
    title,
    description: siteConfig.description,
  },

  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },

  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  // components/theme/theme-color.tsx updates this to match the visitor's theme.
  themeColor: siteConfig.themeColors.dark,
  width: 'device-width',
  initialScale: 1,
  // Lets content use the full screen on notched iPhones. Safe-area padding
  // keeps fixed elements clear of the notch and home indicator.
  viewportFit: 'cover',
};

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.person,
  alternateName: siteConfig.name,
  jobTitle: siteConfig.role,
  description: siteConfig.description,
  url: siteConfig.url,
  email: `mailto:${siteConfig.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: siteConfig.location.city,
    addressCountry: siteConfig.location.countryCode,
  },
  sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
  knowsAbout: [
    'Software engineering',
    'Database design',
    'PostgreSQL',
    'Supabase',
    'React',
    'Next.js',
    'TypeScript',
    'JavaScript',
  ],
};
