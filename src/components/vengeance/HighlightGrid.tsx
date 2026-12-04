'use client';

import React, { useId, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { LuArrowUpRight } from 'react-icons/lu';
import { cn } from '@/lib/utils';

export interface HighlightCell {
  id: string;
  index?: string;
  eyebrow?: string;
  title: string;
  description: string;
  meta?: string;
  href?: string;
}

interface HighlightGridProps {
  cells: HighlightCell[];
  columns?: 2 | 3 | 4;
  darkSurface?: boolean;
  className?: string;
}

/**
 * Vengeance UI — HighlightGrid
 * Card-free architectural grid separated strictly by crisp hairline rules.
 * Hovering any cell glides a smooth Framer Motion layoutId highlight behind it.
 */
export function HighlightGrid({
  cells,
  columns = 4,
  darkSurface = false,
  className = ''
}: HighlightGridProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const groupId = useId();

  const colClass =
    columns === 2
      ? 'sm:grid-cols-2'
      : columns === 3
      ? 'sm:grid-cols-2 lg:grid-cols-3'
      : 'sm:grid-cols-2 lg:grid-cols-4';

  const borderColor = darkSurface
    ? 'border-white/12'
    : 'border-[#14213D]/14 dark:border-white/12';

  return (
    <div
      onMouseLeave={() => setHoveredId(null)}
      className={cn(
        'grid border-t border-l',
        borderColor,
        colClass,
        className
      )}
    >
      {cells.map((cell) => {
        const isHovered = hoveredId === cell.id;
        const inner = (
          <div className="relative z-10 flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                {cell.index && (
                  <span className="font-mono text-lg font-extrabold tabular-nums text-[#D7263D]">
                    {cell.index}
                  </span>
                )}
                {cell.eyebrow && (
                  <span
                    className={cn(
                      'font-mono text-[11px] font-semibold uppercase tracking-wider',
                      darkSurface
                        ? 'text-[#F4EEE1]/65'
                        : 'text-slate-500 dark:text-[#F4EEE1]/60'
                    )}
                  >
                    {cell.eyebrow}
                  </span>
                )}
              </div>

              <h3
                className={cn(
                  'text-lg sm:text-xl font-bold leading-snug transition-colors duration-150',
                  darkSurface
                    ? 'text-white'
                    : 'text-[#14213D] dark:text-white group-hover:text-[#D7263D]'
                )}
              >
                {cell.title}
              </h3>

              <p
                className={cn(
                  'text-sm leading-relaxed',
                  darkSurface
                    ? 'text-[#F4EEE1]/75'
                    : 'text-slate-700 dark:text-[#F4EEE1]/75'
                )}
              >
                {cell.description}
              </p>
            </div>

            {(cell.meta || cell.href) && (
              <div
                className={cn(
                  'flex items-center justify-between pt-4 border-t',
                  borderColor
                )}
              >
                {cell.meta ? (
                  <span
                    className={cn(
                      'font-mono text-xs font-semibold',
                      darkSurface ? 'text-[#F4EEE1]/90' : 'text-[#D7263D]'
                    )}
                  >
                    {cell.meta}
                  </span>
                ) : (
                  <span />
                )}
                {cell.href && (
                  <LuArrowUpRight
                    size={16}
                    className={cn(
                      'transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
                      darkSurface ? 'text-[#F4EEE1]' : 'text-[#14213D] dark:text-[#F4EEE1]'
                    )}
                  />
                )}
              </div>
            )}
          </div>
        );

        return (
          <div
            key={cell.id}
            onMouseEnter={() => setHoveredId(cell.id)}
            onFocus={() => setHoveredId(cell.id)}
            className={cn('group relative border-r border-b', borderColor)}
          >
            {isHovered && (
              <motion.div
                layoutId={`highlight-cell-${groupId}`}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 360, damping: 32 }
                }
                className={cn(
                  'pointer-events-none absolute inset-0 z-0',
                  darkSurface
                    ? 'bg-white/[0.06]'
                    : 'bg-[#14213D]/[0.035] dark:bg-white/[0.04]'
                )}
              />
            )}
            {cell.href ? (
              <Link href={cell.href} className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7263D]">
                {inner}
              </Link>
            ) : (
              inner
            )}
          </div>
        );
      })}
    </div>
  );
}

export default HighlightGrid;
