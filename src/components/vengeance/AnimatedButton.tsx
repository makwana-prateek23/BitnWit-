'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface BaseButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
}

/**
 * Vengeance UI — AnimatedButton
 * Tactile spring button with continuous masked light shine across label.
 */
export function AnimatedButton({
  children,
  className = '',
  href,
  external,
  onClick,
  type = 'button',
  disabled,
  ariaLabel
}: BaseButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  const inner = (
    <motion.span
      whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 460, damping: 28, mass: 0.5 }}
      className={cn(
        'group relative inline-flex min-h-[44px] items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm sm:text-base font-semibold tracking-tight transition-colors duration-200',
        'bg-[#D7263D] hover:bg-[#b81d32] text-white shadow-sm',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7263D] focus-visible:ring-offset-2',
        className
      )}
    >
      {/* Subtle diagonal shine sweep */}
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg]"
          animate={{ translateX: ['-120%', '220%'] }}
          transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.8, ease: 'easeInOut' }}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.span>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noreferrer" aria-label={ariaLabel} className="inline-flex">
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} aria-label={ariaLabel} className="inline-flex">
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} aria-label={ariaLabel} className="inline-flex">
      {inner}
    </button>
  );
}

/**
 * Vengeance UI — LiquidButton
 * Organic fluid fill that expands from the pointer entry coordinates.
 */
export function LiquidButton({
  children,
  className = '',
  href,
  external,
  onClick,
  type = 'button',
  ariaLabel
}: BaseButtonProps) {
  const btnRef = useRef<HTMLSpanElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const updateOrigin = (e: React.MouseEvent<HTMLElement>) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y });
  };

  const content = (
    <span
      ref={btnRef}
      onMouseEnter={(e) => {
        updateOrigin(e);
        setHovered(true);
      }}
      onMouseMove={updateOrigin}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        'group relative inline-flex min-h-[44px] items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#14213D]/25 dark:border-[#F4EEE1]/25 bg-transparent px-6 py-3 text-sm sm:text-base font-semibold text-[#14213D] dark:text-[#F4EEE1] transition-colors duration-300',
        'hover:text-white dark:hover:text-[#0B0B0C] active:scale-[0.98]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] dark:focus-visible:ring-[#F4EEE1]',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#14213D] dark:bg-[#F4EEE1] transition-transform duration-500 ease-out"
        style={{
          transformOrigin: `${coords.x}% ${coords.y}%`,
          transform: prefersReducedMotion
            ? hovered
              ? 'scale(1)'
              : 'scale(0)'
            : hovered
            ? 'scale(1.05)'
            : 'scale(0)',
          opacity: hovered ? 1 : 0
        }}
      />
      <span className="relative z-10 inline-flex items-center gap-2 transition-colors duration-200">
        {children}
      </span>
    </span>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noreferrer" aria-label={ariaLabel} className="inline-flex">
          {content}
        </a>
      );
    }
    return (
      <Link href={href} aria-label={ariaLabel} className="inline-flex">
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className="inline-flex">
      {content}
    </button>
  );
}

/**
 * Vengeance UI — RadialGlowButton
 * Interactive pointer-tracked radial border spotlight button.
 */
export function RadialGlowButton({
  children,
  className = '',
  href,
  external,
  onClick,
  type = 'button',
  ariaLabel
}: BaseButtonProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  const inner = (
    <span
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={cn(
        'relative inline-flex min-h-[44px] items-center justify-center rounded-full p-[1.5px] overflow-hidden transition-transform duration-150 active:scale-[0.98]',
        'bg-[#14213D]/15 dark:bg-white/15',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(110px circle at ${pos.x}px ${pos.y}px, #D7263D, transparent 70%)`
        }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2 rounded-full bg-white dark:bg-[#0B0B0C] px-6 py-2.5 text-sm sm:text-base font-semibold text-[#14213D] dark:text-[#F4EEE1]">
        {children}
      </span>
    </span>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noreferrer" aria-label={ariaLabel} className="inline-flex">
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} aria-label={ariaLabel} className="inline-flex">
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className="inline-flex">
      {inner}
    </button>
  );
}
