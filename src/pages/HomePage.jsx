import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Package,
  Warehouse,
  Plane,
  PackageCheck,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import NetworkExplorerSection from '../components/NetworkExplorerSection';
import Reveal from '../components/Reveal';
import ServiceIcon from '../components/ServiceIcon';
import CTASection from '../components/CTASection';
import {
  BRAND,
  MILESTONES_DATA,
  PLACEHOLDER_STATS,
  SERVICES_DATA,
  WHY_CHOOSE_DATA,
} from '../data/siteConfig';
import { IMAGES } from '../data/images';

const PROCESS_ICONS = [Package, Warehouse, Plane, PackageCheck];

export default function HomePage() {
  return (
    <>
      <PageMeta
        title="STEDEX Logistics LLP — Steady Moves for Seamless Supply Chains"
        description="STEDEX keeps international supply chains moving steadily through coordinated air freight, ocean shipping, and ready-to-dispatch warehousing."
      />

      {/* ==================== SECTION 1: HERO BANNER ==================== */}
      <section className="relative md:min-h-[100svh] md:flex md:items-center overflow-hidden bg-gradient-to-b from-[#F2F8FC] via-white to-white dark:from-[#0F1E2E] dark:via-[#0B1520] dark:to-[#0B1520] pt-24 pb-10 sm:pt-28 md:pb-20 border-b border-[#B0D8EB]/40 dark:border-[#B0D8EB]/15">
        {/* Desktop & Tablet Full-Bleed Multimodal Banner */}
        <div className="pointer-events-none hidden md:block absolute inset-0 overflow-hidden">
          <img
            src={IMAGES.heroBanner}
            alt="STEDEX Logistics LLP global air freight, sea freight, and warehousing hub"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/78 via-white/35 via-40% to-transparent dark:from-[#0B1520]/90 dark:via-[#0B1520]/55 dark:to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-xl space-y-5">
            <h1 className="text-[40px] font-bold leading-[1.06] tracking-[-0.03em] text-[#172B3A] dark:text-white sm:text-5xl lg:text-[56px]">
              Steady Moves for{' '}
              <span className="text-[#155EEF] dark:text-[#60A5FA]">
                Seamless Supply Chains.
              </span>
            </h1>

            <p className="max-w-lg text-[17px] leading-[1.58] text-[#172B3A]/90 dark:text-[#DCE8F5] sm:text-lg sm:leading-relaxed">
              STEDEX keeps international supply chains moving steadily through
              coordinated air freight, ocean shipping, and ready-to-dispatch
              warehousing.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-3.5 pt-1">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full bg-[#155EEF] px-6 py-3.5 sm:px-7 sm:py-3.5 text-sm sm:text-[15px] font-semibold text-white shadow-[0_12px_28px_-8px_rgba(23,43,58,0.22)] transition-colors duration-200 hover:bg-[#0E46BA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155EEF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B1520]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/contact#quote"
                className="inline-flex items-center rounded-full border border-[#172B3A]/20 dark:border-white/25 bg-white/95 dark:bg-[#0B1520]/85 px-6 py-3.5 sm:px-7 sm:py-3.5 text-sm sm:text-[15px] font-semibold text-[#172B3A] dark:text-white transition-colors duration-200 hover:border-[#155EEF] hover:text-[#155EEF] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155EEF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B1520]"
              >
                Get a Quote
              </Link>
            </div>

            <p className="pt-1 text-sm font-semibold text-[#172B3A]/85 dark:text-[#CFE0F0]">
              Air Freight
              <span aria-hidden="true" className="mx-2 text-[#155EEF] dark:text-[#60A5FA]">·</span>
              Sea Freight
              <span aria-hidden="true" className="mx-2 text-[#155EEF] dark:text-[#60A5FA]">·</span>
              Warehousing
            </p>
          </div>

          {/* Mobile Cropped Visual Frame (Airplane, Container Port & Warehouse below text) */}
          <div className="mt-7 overflow-hidden rounded-3xl border border-[#B0D8EB]/60 dark:border-[#B0D8EB]/20 shadow-[0_20px_50px_-22px_rgba(23,43,58,0.2)] dark:shadow-[0_20px_50px_-22px_rgba(0,0,0,0.65)] md:hidden">
            <img
              src={IMAGES.heroBannerMobile}
              alt="STEDEX Logistics LLP air freight, ocean port, and warehousing hub"
              fetchPriority="high"
              className="aspect-[10/11] w-full object-cover object-[center_52%]"
            />
          </div>
        </div>
      </section>

      {/* ==================== SECTION 2: 4-STEP LOGISTICS PROCESS ==================== */}
      <section className="bg-saas-mesh py-20 sm:py-24 border-b border-[#B0D8EB]/35 dark:border-[#B0D8EB]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-xl text-3xl font-bold tracking-tight text-[#172B3A] dark:text-white sm:text-4xl">
                Four Steady Stages From Pickup to Delivery
              </h2>
              <p className="max-w-md text-sm text-[#687783] dark:text-[#A8BDCF]">
                One seamless workflow keeps every consignment predictable from origin dock to final handover.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES_DATA.map((step, idx) => {
              const Icon = PROCESS_ICONS[idx] || Plane;
              return (
                <Reveal key={step.code} delay={idx * 0.04}>
                  <div className="glass-card flex h-full flex-col justify-between rounded-2xl bg-white/90 p-6">
                    <div>
                      <div className="mb-5 flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2F8FC] dark:bg-[#183047] text-[#155EEF] dark:text-[#60A5FA]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="text-xs font-bold tracking-widest text-[#155EEF] dark:text-[#60A5FA] tabular-nums">
                          {step.number}
                        </span>
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#687783] dark:text-[#9BB2C7] mb-1">
                        {step.code}
                      </p>
                      <h3 className="text-lg font-bold text-[#172B3A] dark:text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#687783] dark:text-[#B8CAE0]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 3: ABOUT STEDEX ==================== */}
      <section className="bg-white dark:bg-[#0B1520] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#B0D8EB]/45 dark:border-[#B0D8EB]/20 shadow-[0_20px_50px_-28px_rgba(23,43,58,0.14)]">
                <img
                  src={IMAGES.warehouseHub}
                  alt="Modern STEDEX warehousing and cargo handling center"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] dark:text-white sm:text-4xl lg:leading-[1.16]">
                  Steady Execution Built Around Your Supply Chain.
                </h2>
              </Reveal>

              <p className="text-base leading-relaxed text-[#687783] dark:text-[#B8CAE0]">
                {BRAND.legalName} delivers steady moves for seamless supply
                chains—unifying international air freight, ocean shipping, and
                ready-to-dispatch warehousing from our headquarters in{' '}
                <strong className="font-semibold text-[#172B3A] dark:text-white">
                  Bangalore, Karnataka
                </strong>
                .
              </p>

              <p className="text-base leading-relaxed text-[#687783] dark:text-[#B8CAE0]">
                By connecting origin pickup, clean warehouse staging, and scheduled air and ocean departures, we eliminate fragmented handoffs and keep inventory moving on time.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-1">
                {PLACEHOLDER_STATS.map((stat, idx) => (
                  <div
                    key={stat.id}
                    className="rounded-2xl border border-[#B0D8EB]/45 dark:border-[#B0D8EB]/20 bg-[#F2F8FC]/55 dark:bg-[#112030] p-4"
                  >
                    <p className={`text-base font-bold ${idx === 0 ? 'text-[#155EEF] dark:text-[#60A5FA]' : 'text-[#172B3A] dark:text-white'}`}>
                      {stat.value}
                    </p>
                    <p className="text-xs font-semibold text-[#172B3A]/85 dark:text-[#DCE8F5]">
                      {stat.label}
                    </p>
                    <p className="text-[11px] text-[#687783] dark:text-[#9BB2C7] mt-0.5">
                      {stat.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#155EEF] dark:text-[#60A5FA] hover:underline"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 4: OUR SERVICES ==================== */}
      <section className="bg-gradient-to-b from-[#F2F8FC]/80 to-white dark:from-[#0F1E2E] dark:to-[#0B1520] py-20 sm:py-24 border-y border-[#B0D8EB]/35 dark:border-[#B0D8EB]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-xl text-3xl font-bold tracking-tight text-[#172B3A] dark:text-white sm:text-4xl">
                Seamless Cargo &amp; Supply Chain Solutions
              </h2>
              <p className="max-w-md text-sm text-[#687783] dark:text-[#A8BDCF]">
                Air freight, sea freight, warehousing, and ground support engineered for steady global trade.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.03}>
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#B0D8EB]/50 dark:border-[#B0D8EB]/20 bg-white dark:bg-[#112030] p-7 transition-shadow duration-200 hover:shadow-[0_18px_40px_-20px_rgba(23,43,58,0.12)] dark:hover:border-[#60A5FA]/40">
                  <div>
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2F8FC] dark:bg-[#183047] text-[#155EEF] dark:text-[#60A5FA] transition-colors duration-200 group-hover:bg-[#155EEF] group-hover:text-white">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </div>

                    <h3 className="text-xl font-bold text-[#172B3A] dark:text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#687783] dark:text-[#B8CAE0]">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F5F7F9] dark:border-[#1D344C]">
                    <Link
                      to={`/services#${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#172B3A] dark:text-[#E2EDF7] transition-colors group-hover:text-[#155EEF] dark:group-hover:text-[#60A5FA]"
                    >
                      <span>Learn More</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 5: 3D PILLAR SLIDER ==================== */}
      <NetworkExplorerSection />

      {/* ==================== SECTION 6: WHY CHOOSE STEDEX? ==================== */}
      <section className="bg-[#F2F8FC]/55 dark:bg-[#0F1E2E] py-20 sm:py-24 border-t border-[#B0D8EB]/35 dark:border-[#B0D8EB]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-xl text-3xl font-bold tracking-tight text-[#172B3A] dark:text-white sm:text-4xl">
                Why Supply Chains Move Steadily With STEDEX.
              </h2>
              <p className="max-w-md text-sm text-[#687783] dark:text-[#A8BDCF]">
                {BRAND.altHeadline} Disciplined coordination backed by clear updates and careful handling.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_DATA.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.03}>
                <div className="h-full rounded-2xl border border-[#B0D8EB]/50 dark:border-[#B0D8EB]/20 bg-white dark:bg-[#112030] p-7">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2F8FC] dark:bg-[#183047] text-[#155EEF] dark:text-[#60A5FA]">
                    <ServiceIcon name={item.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#172B3A] dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#687783] dark:text-[#B8CAE0]">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 7: CALL TO ACTION ==================== */}
      <CTASection />
    </>
  );
}
