'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { LuPlus } from 'react-icons/lu';
import { cn } from '@/lib/utils';

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

/**
 * Vengeance UI — FaqAccordion
 * Borderless architectural hairline FAQ list without outer box clutter.
 */
export function FaqAccordion({
  items,
  className = ''
}: {
  items: FaqEntry[];
  className?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={cn('divide-y divide-[#14213D]/14 dark:divide-white/12 border-y border-[#14213D]/14 dark:border-white/12', className)}>
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="group">
            <button
              type="button"
              id={`v-faq-btn-${item.id}`}
              aria-expanded={isOpen}
              aria-controls={`v-faq-panel-${item.id}`}
              onClick={() => setOpenId((cur) => (cur === item.id ? null : item.id))}
              className="flex w-full min-h-[56px] items-center justify-between gap-4 py-5 sm:py-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7263D]"
            >
              <span className="flex items-baseline gap-4 sm:gap-6">
                <span className="font-mono text-xs font-bold tabular-nums text-[#D7263D] shrink-0">
                  0{idx + 1}
                </span>
                <span className="text-base sm:text-xl font-bold text-[#14213D] dark:text-white group-hover:text-[#D7263D] transition-colors">
                  {item.question}
                </span>
              </span>

              <span
                className={cn(
                  'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#14213D]/15 dark:border-white/15 transition-all duration-200',
                  isOpen
                    ? 'rotate-45 bg-[#D7263D] border-[#D7263D] text-white'
                    : 'text-[#14213D] dark:text-[#F4EEE1] group-hover:border-[#D7263D] group-hover:text-[#D7263D]'
                )}
              >
                <LuPlus size={16} />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`v-faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`v-faq-btn-${item.id}`}
                  initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pl-9 sm:pl-11 pr-4 max-w-3xl">
                    <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-[#F4EEE1]/80">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export default FaqAccordion;
