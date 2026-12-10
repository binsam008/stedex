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
        title="Logistics & Transportation Services | STEDEX Logistics LLP"
        description="Explore STEDEX services: Road Transportation, Freight Management, Warehousing & Storage, Supply Chain Management, Last-Mile Delivery, and Customized Logistics."
      />

      <PageHero
        badge="Our Services"
        breadcrumb="Services"
        title="Comprehensive Logistics Built for"
        highlight="Speed & Reliability."
        description="From full-truckload road corridors and smart warehousing to precision last-mile delivery—discover tailored cargo solutions engineered out of Bangalore."
      />

      {/* Quick Service Jump Bar */}
      <section className="bg-white/95 border-b border-[#172B3A]/8 py-4 sticky top-[64px] z-30 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {SERVICES_DATA.map((service) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#172B3A]/10 bg-[#F2F8FC]/60 px-3.5 py-1.5 text-xs font-semibold text-[#172B3A] transition-colors hover:border-[#FF641C] hover:bg-white hover:text-[#FF641C]"
              >
                <ServiceIcon name={service.iconName} className="h-3.5 w-3.5 text-[#FF641C]" />
                <span>{service.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Image-and-Content Service Sections */}
      <div className="divide-y divide-[#172B3A]/8">
        {SERVICES_DATA.map((service, idx) => {
          const isReversed = idx % 2 === 1;
          const displayTitle =
            service.slug === 'supply-chain-solutions'
              ? 'Supply Chain Management'
              : service.slug === 'customized-logistics'
              ? 'Customized Logistics Solutions'
              : service.title;

          return (
            <section
              key={service.id}
              id={service.slug}
              className={`py-20 sm:py-24 ${
                isReversed ? 'bg-[#F2F8FC]/65' : 'bg-white'
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                  {/* Image Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <Reveal>
                      <div className="relative overflow-hidden rounded-2xl border border-[#172B3A]/10 bg-white p-2 shadow-[0_20px_50px_-24px_rgba(23,43,58,0.18)]">
                        <ServiceVisual
                          imageKey={service.imageKey}
                          alt={`${displayTitle} by STEDEX`}
                          className="aspect-[16/11] w-full rounded-xl object-cover"
                        />
                      </div>
                    </Reveal>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <Reveal delay={0.06}>
                      <div className="flex items-center gap-3">
                        <span className="h-[2px] w-7 bg-[#FF641C]" />
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF641C]">
                          0{idx + 1} · Core Capability
                        </span>
                      </div>

                      <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl">
                        {displayTitle}
                      </h2>
                    </Reveal>

                    <Reveal delay={0.12}>
                      <p className="text-base leading-relaxed text-[#687783]">
                        {service.fullDesc}
                      </p>
                    </Reveal>

                    <Reveal delay={0.16}>
                      <div className="rounded-xl bg-white p-6 border border-[#172B3A]/10 space-y-3">
                        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#172B3A]">
                          Key Benefits
                        </h3>
                        <ul className="space-y-2.5">
                          {service.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2.5 text-sm text-[#172B3A]/90"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#FF641C]"
                                aria-hidden="true"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>

                    <Reveal delay={0.2}>
                      <div className="pt-1">
                        <Link
                          to={`/contact?service=${encodeURIComponent(displayTitle)}#quote`}
                          className="inline-flex items-center gap-2.5 rounded-full bg-[#FF641C] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(255,100,28,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e85512]"
                        >
                          <span>Enquire About {service.title}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CTASection
        headline="Need a Tailored Logistics Plan?"
        supportingText="Tell us your pickup point, destination, and cargo profile—our Bangalore team will craft a dependable shipping plan."
      />
    </>
  );
}
