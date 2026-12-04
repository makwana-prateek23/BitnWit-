'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useSpring,
  useTransform
} from 'framer-motion';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Vengeance UI — StaggerText
 * Masked word-by-word or letter-by-letter slide-up reveal.
 */
export function StaggerText({
  text,
  children,
  delay = 0,
  divideBy = 'word',
  className = '',
  highlightWords = []
}: {
  text?: string;
  children?: string;
  delay?: number;
  divideBy?: 'word' | 'letter';
  className?: string;
  highlightWords?: string[];
}) {
  const content = text ?? children ?? '';
  const prefersReducedMotion = useReducedMotion();
  const parts = divideBy === 'letter' ? content.split('') : content.split(' ');
  const stagger = divideBy === 'letter' ? 0.018 : 0.045;

  if (prefersReducedMotion) {
    return (
      <span className={className}>
        {parts.map((part, i) => {
          const isHighlight = highlightWords.some((hw) =>
            part.toLowerCase().includes(hw.toLowerCase())
          );
          return (
            <span key={i} className={isHighlight ? 'text-[#D7263D]' : undefined}>
              {part}
              {divideBy === 'word' && i < parts.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </span>
    );
  }

  return (
    <motion.span
      className={cn('inline-block', className)}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: stagger, delayChildren: delay }
        }
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
    >
      {parts.map((part, i) => {
        const isHighlight = highlightWords.some((hw) =>
          part.toLowerCase().includes(hw.toLowerCase())
        );
        return (
          <span
            key={i}
            className="inline-block overflow-hidden align-bottom pb-[0.06em]"
            style={{ marginRight: divideBy === 'word' && i < parts.length - 1 ? '0.26em' : undefined }}
          >
            <motion.span
              variants={{
                hidden: { y: '115%', opacity: 0 },
                show: {
                  y: '0%',
                  opacity: 1,
                  transition: { duration: 0.55, ease: EASE }
                }
              }}
              className={cn('inline-block will-change-transform', isHighlight && 'text-[#D7263D]')}
            >
              {part === ' ' ? '\u00A0' : part}
            </motion.span>
          </span>
        );
      })}
    </motion.span>
  );
}

/**
 * Vengeance UI — MorphText
 * Blur-morph rotating words for dynamic capability headlines.
 */
export function MorphText({
  words,
  interval = 2800,
  className = ''
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || words.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words.length, interval, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return <span className={cn('text-[#D7263D]', className)}>{words[0]}</span>;
  }

  return (
    <span className={cn('relative inline-flex items-baseline align-baseline', className)}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, filter: 'blur(6px)', y: 8 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          exit={{ opacity: 0, filter: 'blur(6px)', y: -8 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="inline-block text-[#D7263D]"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Vengeance UI — FlipText
 * 3D character wave flip reveal on hover/mount.
 */
export function FlipText({
  children,
  className = '',
  delay = 0
}: {
  children: string;
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const words = useMemo(() => children.split(' '), [children]);

  if (prefersReducedMotion) {
    return <span className={className}>{children}</span>;
  }

  let charOffset = 0;

  return (
    <span className={cn('inline-flex flex-wrap gap-x-[0.26em]', className)} style={{ perspective: '800px' }}>
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-flex">
          {word.split('').map((char, cIdx) => {
            const idx = charOffset++;
            return (
              <motion.span
                key={cIdx}
                initial={{ rotateX: -85, opacity: 0 }}
                whileInView={{ rotateX: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: delay + idx * 0.022,
                  ease: EASE
                }}
                style={{ transformStyle: 'preserve-3d' }}
                className="inline-block origin-bottom"
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

/**
 * Vengeance UI — StatsCounter
 * Scroll-triggered spring numeric counter.
 */
export function StatsCounter({
  value,
  suffix = '',
  prefix = '',
  className = ''
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();

  const spring = useSpring(0, { stiffness: 65, damping: 18, mass: 0.8 });
  const display = useTransform(spring, (latest) => Math.round(latest).toString());
  const [rendered, setRendered] = useState(prefersReducedMotion ? String(value) : '0');

  useEffect(() => {
    if (prefersReducedMotion) {
      setRendered(String(value));
      return;
    }
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, value, spring, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const unsub = display.on('change', (v) => setRendered(v));
    return () => unsub();
  }, [display, prefersReducedMotion]);

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}
      {rendered}
      {suffix}
    </span>
  );
}

/**
 * Vengeance UI — AsciiGlitchRipple
 * Subtle character-scramble ripple on hover for monospace technical labels.
 */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-';

export function AsciiGlitchRipple({
  text,
  className = ''
}: {
  text: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);
  const prefersReducedMotion = useReducedMotion();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const trigger = () => {
    if (prefersReducedMotion) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    let iteration = 0;
    intervalRef.current = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );
      iteration += 1 / 2;
      if (iteration >= text.length && intervalRef.current) {
        clearInterval(intervalRef.current);
        setDisplay(text);
      }
    }, 24);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <span onMouseEnter={trigger} className={cn('font-mono select-none', className)}>
      {display}
    </span>
  );
}
