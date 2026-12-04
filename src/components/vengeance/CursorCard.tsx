'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface CursorCardProps {
  children: React.ReactNode;
  image: string;
  description: string;
  href?: string;
  className?: string;
}

/**
 * Vengeance UI — CursorCard
 * Inline editorial link that floats a smooth spring-tracked preview near the cursor.
 */
export function CursorCard({
  children,
  image,
  description,
  href = '#',
  className = ''
}: CursorCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 24, stiffness: 280 });
  const springY = useSpring(y, { damping: 24, stiffness: 280 });

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    x.set(e.clientX - 120);
    y.set(e.clientY + 20);
  };

  return (
    <>
      <Link
        href={href}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
        className={cn(
          'relative inline-block font-bold underline decoration-[#D7263D]/60 decoration-2 underline-offset-4 text-[#14213D] dark:text-[#F4EEE1] transition-colors hover:text-[#D7263D]',
          className
        )}
      >
        {children}
      </Link>

      {mounted &&
        !prefersReducedMotion &&
        typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 6 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
                style={{ left: springX, top: springY }}
                className="pointer-events-none fixed z-50 hidden md:block w-60 overflow-hidden rounded-xl border border-[#14213D]/20 dark:border-white/15 bg-white dark:bg-[#0B0B0C] p-2.5 shadow-2xl"
              >
                <img
                  src={image}
                  alt={description}
                  className="h-32 w-full rounded-lg object-cover mb-2"
                />
                <p className="text-xs font-medium text-slate-700 dark:text-[#F4EEE1]/85 leading-snug m-0">
                  {description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

export default CursorCard;
