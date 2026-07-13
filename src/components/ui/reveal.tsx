'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

// One timing curve for every reveal on the site, tuned once here.
const EASE = [0.16, 1, 0.3, 1] as const;
const DURATION = 0.5;

/**
 * Standalone reveal for a single element with no siblings to stagger
 * against (e.g. the About prose block). Triggers on scroll into view.
 */
interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li';
}

export function Reveal({ children, delay = 0, className, as = 'div' }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  const variants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATION, delay, ease: EASE },
    },
  };

  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Parent orchestrator for a list of RevealItems — real staggerChildren,
 * not N independent Reveals each computing their own `index * 0.05`.
 * The parent alone owns hidden/visible and timing; children inherit it.
 */
interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'ul' | 'ol' | 'dl';
  stagger?: number;
}

export function RevealGroup({ children, className, as = 'div', stagger = 0.05 }: RevealGroupProps) {
  const prefersReducedMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: {
      transition: prefersReducedMotion ? {} : { staggerChildren: stagger, delayChildren: 0.05 },
    },
  };

  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={container}
    >
      {children}
    </MotionTag>
  );
}

/**
 * A child of RevealGroup. Deliberately has no initial/whileInView of its
 * own — it inherits hidden/visible from the parent's variant cascade,
 * which is what makes the stagger real orchestration instead of manually
 * offset, independently-triggered animations.
 */
interface RevealItemProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li' | 'article';
}

export function RevealItem({ children, className, as = 'div' }: RevealItemProps) {
  const prefersReducedMotion = useReducedMotion();

  const item: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 14 },
    visible: { opacity: 1, y: 0, transition: { duration: DURATION, ease: EASE } },
  };

  const MotionTag = motion[as];

  return (
    <MotionTag className={className} variants={item}>
      {children}
    </MotionTag>
  );
}
