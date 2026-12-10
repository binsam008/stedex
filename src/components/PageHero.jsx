import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Reveal from './Reveal';

export default function PageHero({ badge, title, highlight, description, breadcrumb }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F2F8FC] via-[#F2F8FC]/60 to-white pt-32 pb-16 sm:pt-36 sm:pb-20 border-b border-[#172B3A]/8">
      {/* Subtle architectural line accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[8%] hidden w-px bg-gradient-to-b from-transparent via-[#B0D8EB]/60 to-transparent lg:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#687783]">
            <Link to="/" className="hover:text-[#FF641C] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#687783]/60" aria-hidden="true" />
            <span className="text-[#172B3A] font-semibold">{breadcrumb}</span>
          </div>

          {badge && (
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#FF641C]" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF641C]">
                {badge}
              </span>
            </div>
          )}

          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-[#172B3A] sm:text-5xl sm:leading-[1.12]">
            {title}{' '}
            {highlight && <span className="text-[#FF641C]">{highlight}</span>}
          </h1>

          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#687783] sm:text-lg">
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
