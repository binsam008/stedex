import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import ServiceIcon from '../components/ServiceIcon';
import ServiceVisual from '../components/ServiceVisual';
import CTASection from '../components/CTASection';
import { SERVICES_DATA } from '../data/siteConfig';

export default function ServicesPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }, [hash]);

  return (
    <>
      <PageMeta
        title="Services for Seamless Supply Chains | STEDEX Logistics LLP"
        description="Explore STEDEX services built for steady supply chains: Air Freight, Sea Freight (FCL & LCL), Warehousing & Storage, Road & Port Transport, and Freight Management."
      />

      <PageHero
        breadcrumb="Services"
        title="Services Built for"
        highlight="Seamless Supply Chains."
        description="Dedicated global air cargo, ocean container shipping, and organized warehousing—coordinated steadily from pickup to final handover."
      />

      {/* Sticky Quick Jump Bar */}
      <section className="bg-white/95 dark:bg-[#0B1520]/95 border-b border-[#B0D8EB]/35 dark:border-[#B0D8EB]/15 py-3.5 sticky top-[64px] z-30 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {SERVICES_DATA.map((service) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#B0D8EB]/50 dark:border-[#B0D8EB]/20 bg-[#F2F8FC]/65 dark:bg-[#112030] px-3.5 py-2 text-xs font-semibold text-[#172B3A] dark:text-[#E2EDF8] transition-colors hover:border-[#155EEF] dark:hover:border-[#60A5FA] hover:bg-white dark:hover:bg-[#172D45] hover:text-[#155EEF] dark:hover:text-[#60A5FA]"
              >
                <ServiceIcon name={service.iconName} className="h-3.5 w-3.5 text-[#155EEF]" />
                <span>{service.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Service Showcases */}
      <div className="divide-y divide-[#B0D8EB]/30">
        {SERVICES_DATA.map((service, idx) => {
          const isReversed = idx % 2 === 1;
          const displayTitle = service.title;

          return (
            <section
              key={service.id}
              id={service.slug}
              className={`py-20 sm:py-24 ${isReversed ? 'bg-[#F2F8FC]/45 dark:bg-[#0F1E2E]' : 'bg-white dark:bg-[#0B1520]'
                }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                  <div
                    className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                  >
                    <div className="overflow-hidden rounded-3xl border border-[#B0D8EB]/45 dark:border-[#B0D8EB]/20 shadow-[0_20px_50px_-28px_rgba(23,43,58,0.14)] dark:shadow-[0_20px_50px_-28px_rgba(0,0,0,0.6)]">
                      <ServiceVisual
                        imageKey={service.imageKey}
                        alt={`${displayTitle} by STEDEX`}
                        className="aspect-[16/11] w-full object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                  >
                    <Reveal>
                      <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] dark:text-white sm:text-4xl">
                        {displayTitle}
                      </h2>
                    </Reveal>

                    <p className="text-base leading-relaxed text-[#687783] dark:text-[#B8CAE0]">
                      {service.fullDesc}
                    </p>

                    <ul className="space-y-2.5 rounded-2xl border border-[#B0D8EB]/45 dark:border-[#B0D8EB]/20 bg-white dark:bg-[#112030] p-6">
                      {service.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 text-sm text-[#172B3A]/90 dark:text-[#E2EDF8]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#155EEF] dark:text-[#60A5FA]"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-1">
                      <Link
                        to={`/contact?service=${encodeURIComponent(displayTitle)}#quote`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#155EEF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(21,94,239,0.5)] transition-colors duration-200 hover:bg-[#0E46BA]"
                      >
                        <span>Enquire About {service.title}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CTASection
        headline="Need a Steady Plan for Your Supply Chain?"
        supportingText="Share your origin, destination, and cargo profile—our logistics team will craft a seamless air, ocean, or warehousing workflow."
      />
    </>
  );
}
