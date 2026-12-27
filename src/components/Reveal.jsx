import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export default function Reveal({
  children,
  delay = 0,
  x = 0,
  y = 14,
  duration = 0.42,
  className = '',
  once = true,
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0.01 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once, amount: 'some' }}
        transition={{ duration: 0.2, delay: Math.min(delay, 0.08), ease: 'easeOut' }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: 'some' }}
      transition={{
        duration,
        delay,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
