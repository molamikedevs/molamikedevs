import { Besley, Figtree } from 'next/font/google';

export const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-figtree',
  display: 'swap',
});

// Display face. A Clarendon, the style dictionaries use for headwords.
export const besley = Besley({
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  variable: '--font-besley',
  display: 'swap',
});
