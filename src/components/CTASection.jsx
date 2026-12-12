import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

export default function CTASection({
  headline = "Let's Move Your Business Forward.",
  supportingText = 'Looking for a reliable logistics partner? Let’s discuss your transportation requirements.',
  primaryLabel = 'Get a Quote',
  primaryTo = '/contact#quote',
  secondaryLabel = 'Contact Us',
  secondaryTo = '/contact',
}) {
  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl bg-gradient-to-br from-[#F2F8FC] via-[#EAF4FA] to-[#B0D8EB]/45 border border-[#B0D8EB]/60 px-6 py-12 sm:px-12 sm:py-16 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl lg:leading-[1.15]">
                {headline}
              </h2>
              <p className="text-base leading-relaxed text-[#687783] sm:text-lg">
                {supportingText}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                to={primaryTo}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF641C] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(255,100,28,0.5)] transition-colors duration-200 hover:bg-[#e85512]"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to={secondaryTo}
                className="inline-flex items-center rounded-full border border-[#172B3A]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#172B3A] transition-colors duration-200 hover:border-[#FF641C] hover:text-[#FF641C]"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
