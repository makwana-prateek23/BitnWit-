'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface PerspectiveGridProps {
  className?: string;
  children?: React.ReactNode;
}

/**
 * Vengeance UI — PerspectiveGrid
 * Architectural 3D floor grid receding toward a subtle horizon fade.
 */
export function PerspectiveGrid({ className = '', children }: PerspectiveGridProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={cn('relative w-full overflow-hidden', className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden"
        style={{ perspective: '700px' }}
      >
        <motion.div
          className="w-[180%] h-[160%] origin-bottom opacity-[0.18] dark:opacity-[0.22]"
          style={{
            transform: 'rotateX(62deg)',
            backgroundImage: `
              linear-gradient(to right, rgba(20, 33, 61, 0.35) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(20, 33, 61, 0.35) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 10%, transparent 75%)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 10%, transparent 75%)'
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  backgroundPositionY: ['0px', '48px']
                }
          }
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default PerspectiveGrid;
