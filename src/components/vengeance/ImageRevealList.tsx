'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { LuArrowUpRight } from 'react-icons/lu';
import { cn } from '@/lib/utils';

export interface RevealListItem {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  meta: string;
  tags?: string[];
  image: string;
  imageAlt: string;
  href: string;
  externalHref?: string;
  badge?: string;
}

interface ImageRevealListProps {
  items: RevealListItem[];
  className?: string;
}

/**
 * Vengeance UI — ImageRevealList
 * Card-free editorial row index: hovering any row smoothly reveals a cursor-tracked
 * visual preview and slides a subtle accent hairline across the row.
 */
export function ImageRevealList({ items, className = '' }: ImageRevealListProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isPointerFine, setIsPointerFine] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 24 });
  const springY = useSpring(y, { stiffness: 260, damping: 24 });

  useEffect(() => {
    setIsPointerFine(window.matchMedia('(pointer: fine)').matches);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    x.set(e.clientX + 24);
    y.set(e.clientY - 90);
  };

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setActiveIndex(null)}
      className={cn('relative border-t border-[#14213D]/15 dark:border-white/15', className)}
    >
      {items.map((item, idx) => {
        const isActive = activeIndex === idx;
        return (
          <div
            key={item.id}
            onMouseEnter={() => setActiveIndex(idx)}
            onFocus={() => setActiveIndex(idx)}
            className="group relative border-b border-[#14213D]/15 dark:border-white/15 transition-colors duration-200 hover:bg-[#14213D]/[0.03] dark:hover:bg-white/[0.03]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-start lg:items-center gap-4 lg:gap-8 py-6 sm:py-8 px-2 sm:px-4">
              {/* Index & Category */}
              <div className="lg:col-span-3 flex items-center gap-4">
                <span className="font-mono text-xs font-bold tabular-nums text-[#D7263D]">
                  {item.index}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-[#F4EEE1]/65">
                    {item.category}
                  </span>
                  {item.badge && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#D7263D]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D7263D]" />
                      {item.badge}
                    </span>
                  )}
                </div>
              </div>

              {/* Title & Plain-English Summary */}
              <div className="lg:col-span-6 space-y-2">
                <Link href={item.href} className="inline-flex items-center gap-2 group-hover:text-[#D7263D] transition-colors">
                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#14213D] dark:text-white group-hover:text-[#D7263D] transition-colors">
                    {item.title}
                  </h3>
                </Link>
                <p className="text-sm text-slate-700 dark:text-[#F4EEE1]/75 leading-relaxed max-w-2xl">
                  {item.summary}
                </p>
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-slate-500 dark:text-[#F4EEE1]/55"
                      >
                        # {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Meta & Action */}
              <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-5 w-full">
                <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-[#F4EEE1]/55">
                  {item.meta}
                </span>

                <div className="flex items-center gap-3">
                  {item.externalHref && (
                    <a
                      href={item.externalHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1 px-3 py-1.5 text-xs font-bold text-[#D7263D] hover:underline"
                    >
                      <span>Live</span>
                      <LuArrowUpRight size={13} />
                    </a>
                  )}
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#14213D]/20 dark:border-white/20 px-4 py-2 text-xs font-semibold text-[#14213D] dark:text-[#F4EEE1] transition-all duration-200 group-hover:border-[#D7263D] group-hover:bg-[#D7263D] group-hover:text-white"
                  >
                    <span>Explore</span>
                    <LuArrowUpRight
                      size={14}
                      className={cn('transition-transform duration-200', isActive && 'translate-x-0.5 -translate-y-0.5')}
                    />
                  </Link>
                </div>
              </div>
            </div>

            {/* Mobile inline preview thumbnail when hovered/focused or compact visual */}
            <div className="lg:hidden px-2 pb-5">
              <Link href={item.href} className="block relative h-44 w-full overflow-hidden rounded-xl bg-[#14213D]/5">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </Link>
            </div>
          </div>
        );
      })}

      {/* Floating Cursor-Tracked Image Preview (Desktop fine pointer only) */}
      {isPointerFine && !prefersReducedMotion && (
        <AnimatePresence>
          {activeItem && (
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              style={{
                left: springX,
                top: springY
              }}
              className="pointer-events-none fixed z-50 hidden lg:block w-72 overflow-hidden rounded-xl border border-[#14213D]/20 dark:border-white/20 bg-[#0B0B0C] shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-3.5 py-2.5 text-[11px] font-mono text-[#F4EEE1]">
                <span className="truncate">{activeItem.title}</span>
                <span className="text-[#D7263D] font-bold shrink-0 ml-2">{activeItem.meta}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

export default ImageRevealList;
