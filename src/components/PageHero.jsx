import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export default function PageHero({ title, highlight, description, breadcrumb }) {
  const shouldReduceMotion = useReducedMotion();

  const itemMotion = (delay) =>
    shouldReduceMotion
      ? {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.18, delay: Math.min(delay, 0.06) },
        }
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.38, delay, ease: EASE_OUT_EXPO },
        };

  return (
    <section className="bg-gradient-to-b from-[#F2F8FC]/70 to-white dark:from-[#0F1F30] dark:to-[#0B1520] pt-32 pb-14 sm:pt-36 sm:pb-16 border-b border-[#B0D8EB]/35 dark:border-[#B0D8EB]/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.nav
            {...itemMotion(0)}
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs font-medium text-[#687783] dark:text-[#9BB2C7]"
          >
            <Link to="/" className="hover:text-[#155EEF] dark:hover:text-[#60A5FA] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#687783]/60 dark:text-[#9BB2C7]/60" aria-hidden="true" />
            <span className="text-[#172B3A] dark:text-white font-semibold">{breadcrumb}</span>
          </motion.nav>

          <motion.h1
            {...itemMotion(0.05)}
            className="text-3xl font-bold tracking-[-0.025em] text-[#172B3A] dark:text-white sm:text-5xl sm:leading-[1.12]"
          >
            {title}{' '}
            {highlight && <span className="text-[#155EEF] dark:text-[#60A5FA]">{highlight}</span>}
          </motion.h1>

          {description && (
            <motion.p
              {...itemMotion(0.11)}
              className="mt-4 max-w-[60ch] text-base leading-[1.65] text-[#4A5A67] dark:text-[#B8CAE0] sm:text-lg"
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
