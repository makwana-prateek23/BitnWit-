'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface AvatarPerson {
  id: string;
  initials: string;
  name: string;
  role: string;
  detail: string;
}

/**
 * Vengeance UI — SharedTooltipAvatars
 * Interactive avatar stack with a spring-animated sliding tooltip on hover/focus.
 */
export function SharedTooltipAvatars({
  items,
  className = ''
}: {
  items: AvatarPerson[];
  className?: string;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={cn('inline-flex items-center -space-x-2.5', className)}>
      {items.map((person, idx) => {
        const isHovered = hoveredId === person.id;
        return (
          <div
            key={person.id}
            onMouseEnter={() => setHoveredId(person.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="relative"
            style={{ zIndex: isHovered ? 30 : items.length - idx }}
          >
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl bg-[#0B0B0C] dark:bg-[#F4EEE1] px-3.5 py-2 text-center shadow-xl border border-white/15"
                >
                  <p className="text-xs font-bold text-white dark:text-[#0B0B0C] leading-tight">
                    {person.name}
                  </p>
                  <p className="text-[10px] font-mono text-[#D7263D] font-semibold">
                    {person.role} · {person.detail}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onFocus={() => setHoveredId(person.id)}
              onBlur={() => setHoveredId(null)}
              aria-label={`${person.name} — ${person.role}`}
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#F4EEE1] dark:border-[#0B0B0C] font-mono text-xs font-extrabold transition-transform duration-200',
                idx % 2 === 0
                  ? 'bg-[#14213D] text-white'
                  : 'bg-[#D7263D] text-white',
                isHovered && 'scale-110 ring-2 ring-[#D7263D]'
              )}
            >
              {person.initials}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default SharedTooltipAvatars;
