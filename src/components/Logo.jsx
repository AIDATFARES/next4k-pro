'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** "N" screen mark (same drawing as public/brand/next4k-mark.svg, built by scripts/generate-assets.mjs). */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="nx-logo__mark">
      <rect width="64" height="64" rx="10" fill="#241a1d" />
      <path d="M17 47V17l30 30V17" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="square" strokeLinejoin="miter" />
      <rect x="40" y="48" width="14" height="5" rx="1.5" fill="#14958a" />
    </svg>
  );
}

/** Next4K logo, links to the homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="nx-logo" aria-label="Next4K home" onClick={onClick}>
      <LogoMark />
      <span className="nx-logo__text">
        <span className="nx-logo__name">Next</span>
        <span className="nx-logo__sub">4K</span>
      </span>
    </Link>
  );
}
