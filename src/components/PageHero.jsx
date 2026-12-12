import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Reveal from './Reveal';

export default function PageHero({ title, highlight, description, breadcrumb }) {
  return (
    <section className="bg-gradient-to-b from-[#F2F8FC]/70 to-white pt-32 pb-14 sm:pt-36 sm:pb-16 border-b border-[#B0D8EB]/35">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs font-medium text-[#687783]"
          >
            <Link to="/" className="hover:text-[#FF641C] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#687783]/60" aria-hidden="true" />
            <span className="text-[#172B3A] font-semibold">{breadcrumb}</span>
          </nav>

          <h1 className="text-3xl font-bold tracking-tight text-[#172B3A] sm:text-5xl sm:leading-[1.12]">
            {title}{' '}
            {highlight && <span className="text-[#FF641C]">{highlight}</span>}
          </h1>

          {description && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#687783] sm:text-lg">
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
