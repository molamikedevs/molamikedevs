'use client';

import Link from 'next/link';

type LogoLinkProps = {
  children: React.ReactNode;
  className?: string;
};

// Next.js does not scroll when a link points to the page you are already on,
// so the logo has to go to the top itself.
export default function LogoLink({ children, className }: LogoLinkProps) {
  return (
    <Link
      href="/"
      onNavigate={() => window.scrollTo({ top: 0 })}
      className={className}
    >
      {children}
    </Link>
  );
}
