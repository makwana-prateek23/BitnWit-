'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';

interface WordRevealProps {
  text: string;
  className?: string;
  accentWord?: string;
  accentClassName?: string;
}

export default function WordReveal({
  text,
  className = '',
  accentWord,
  accentClassName = 'text-red dark:text-[#D7263D]'
}: WordRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');

  if (prefersReducedMotion) {
    return (
      <span className={className}>
        {words.map((word, idx) => {
          const isAccent = accentWord && word.toLowerCase().includes(accentWord.toLowerCase());
          return (
            <span key={idx} className={isAccent ? accentClassName : undefined}>
              {word}{idx < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </span>
    );
  }

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.045,
        delayChildren: 0.1
      }
    }
  };

  const wordVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 12
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <motion.span
      className={`inline-block ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, idx) => {
        const isAccent = accentWord && word.toLowerCase().includes(accentWord.toLowerCase());
        return (
          <span key={idx} className="inline-block overflow-hidden pb-1 align-bottom mr-[0.28em]">
            <motion.span
              variants={wordVariants}
              className={`inline-block ${isAccent ? accentClassName : ''}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </motion.span>
  );
}
