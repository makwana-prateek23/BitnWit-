'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedRaysProps {
  className?: string;
  children?: React.ReactNode;
}

/**
 * Vengeance UI — AnimatedRays
 * Full-bleed architectural volumetric diagonal rays strictly tinted to BITnWIT's brand palette.
 */
export function AnimatedRays({ className = '', children }: AnimatedRaysProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={cn('relative w-full overflow-hidden', className)}>
      {/* Architectural Ray Field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          maskImage: 'radial-gradient(ellipse 85% 70% at 65% 15%, #000 35%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 70% at 65% 15%, #000 35%, transparent 90%)'
        }}
      >
        <motion.div
          className="absolute -inset-[40%] opacity-[0.22] dark:opacity-[0.28]"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  backgroundPosition: ['0% 0%', '100% 50%', '0% 0%']
                }
          }
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: 'linear'
          }}
          style={{
            backgroundImage: `repeating-linear-gradient(
              112deg,
              transparent 0%,
              transparent 6%,
              rgba(20, 33, 61, 0.14) 8%,
              rgba(215, 38, 61, 0.08) 10%,
              transparent 13%
            )`,
            backgroundSize: '220% 220%'
          }}
        />
        <motion.div
          className="absolute -inset-[30%] opacity-[0.16] dark:opacity-[0.2]"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: ['-4%', '4%', '-4%'],
                  opacity: [0.14, 0.24, 0.14]
                }
          }
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          style={{
            backgroundImage: `conic-gradient(
              from 210deg at 75% 0%,
              transparent 0deg,
              rgba(215, 38, 61, 0.14) 22deg,
              transparent 44deg,
              rgba(20, 33, 61, 0.16) 72deg,
              transparent 110deg
            )`
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default AnimatedRays;
