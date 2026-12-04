'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LineHoverLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  onClick?: () => void;
}

/**
 * Vengeance UI — LineHoverLink
 * Precision animated underline reveal link.
 */
export function LineHoverLink({
  href,
  children,
  className = '',
  external = false,
  onClick
}: LineHoverLinkProps) {
  const classes = cn(
    'group relative inline-flex items-center gap-1.5 font-semibold text-[#14213D] dark:text-[#F4EEE1] transition-colors duration-200 hover:text-[#D7263D] dark:hover:text-[#D7263D]',
    className
  );

  const underline = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-right scale-x-0 bg-[#D7263D] transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100"
    />
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" onClick={onClick} className={classes}>
        <span className="relative inline-flex items-center gap-1.5">
          {children}
          {underline}
        </span>
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={classes}>
      <span className="relative inline-flex items-center gap-1.5">
        {children}
        {underline}
      </span>
    </Link>
  );
}

interface CornerButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

/**
 * Vengeance UI — CornerButton
 * Architectural frame with precision corner accents that expand cleanly on hover.
 */
export function CornerButton({ children, href, onClick, className = '' }: CornerButtonProps) {
  const content = (
    <span
      className={cn(
        'group relative inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#14213D]/20 dark:border-white/20 px-6 py-3 text-sm font-semibold text-[#14213D] dark:text-[#F4EEE1] transition-colors duration-200 hover:border-[#D7263D] hover:text-[#D7263D]',
        className
      )}
    >
      <span aria-hidden="true" className="absolute -top-1 -left-1 h-2 w-2 border-t-2 border-l-2 border-[#D7263D] transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
      <span aria-hidden="true" className="absolute -top-1 -right-1 h-2 w-2 border-t-2 border-r-2 border-[#D7263D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      <span aria-hidden="true" className="absolute -bottom-1 -left-1 h-2 w-2 border-b-2 border-l-2 border-[#D7263D] transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:translate-y-0.5" />
      <span aria-hidden="true" className="absolute -bottom-1 -right-1 h-2 w-2 border-b-2 border-r-2 border-[#D7263D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
      {children}
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex">
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className="inline-flex">
      {content}
    </button>
  );
}
