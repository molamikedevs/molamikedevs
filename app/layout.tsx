import { ThemeProvider } from 'next-themes';

import ChatWidget from '@/components/chat/chat-widget';
import ThemeColor from '@/components/theme/theme-color';
import { besley, figtree } from '@/config/fonts';
import { personJsonLd } from '@/config/site';

import './globals.css';
export { metadata, viewport } from '@/config/site';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${besley.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
          }}
        />

        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ThemeColor />

          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-card focus:px-4 focus:py-2 focus:font-semibold focus:text-foreground"
          >
            Skip to content
          </a>

          {children}

          <ChatWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
