import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall } from 'lucide-react';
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
    <section className="relative py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#F2F8FC] via-[#E4F2FA] to-[#B0D8EB]/65 px-6 py-12 sm:px-12 sm:py-16 lg:px-16 border border-[#B0D8EB]/70">
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-4">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-7 bg-[#FF641C]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#172B3A]">
                    Ready for Dispatch
                  </span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl lg:text-[40px] lg:leading-[1.15]">
                  {headline}
                </h2>
                <p className="text-base leading-relaxed text-[#172B3A]/75 sm:text-lg">
                  {supportingText}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to={primaryTo}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#FF641C] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(255,100,28,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e85512]"
                >
                  <span>{primaryLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to={secondaryTo}
                  className="inline-flex items-center gap-2 rounded-full border border-[#172B3A]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#172B3A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF641C]/50 hover:text-[#FF641C]"
                >
                  <PhoneCall className="h-4 w-4 text-[#FF641C]" aria-hidden="true" />
                  <span>{secondaryLabel}</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
