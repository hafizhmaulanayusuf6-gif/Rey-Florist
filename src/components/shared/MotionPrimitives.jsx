import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export const BOTANICAL_EASE = [0.22, 1, 0.36, 1];

export function Reveal({ children, delay = 0, y = 22, className = '' }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: prefersReducedMotion ? 0 : delay, ease: BOTANICAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle editorial image scale-settle entrance using only GPU-composited transform & opacity.
 */
export function EditorialImageReveal({ children, delay = 0, className = '' }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.85, delay, ease: BOTANICAL_EASE }}
      className={`overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Restrained scroll-linked vertical parallax wrapper for layered editorial imagery.
 * Automatically becomes static when prefers-reduced-motion is enabled.
 */
export function ParallaxLayer({ children, offset = 24, className = '' }) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div
      ref={ref}
      style={prefersReducedMotion ? undefined : { y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
