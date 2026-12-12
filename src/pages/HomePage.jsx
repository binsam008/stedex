import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Package,
  Warehouse,
  Truck,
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

const PROCESS_ICONS = [Package, Warehouse, Truck, PackageCheck];

export default function HomePage() {
  return (
    <>
      <PageMeta
        title="STEDEX Logistics LLP — Global Freight, Supply Chain & Transportation"
        description="Smart, reliable and seamless global logistics solutions connecting businesses to worldwide opportunities. Headquartered in Bangalore, STEDEX delivers efficiency, transparency and trust."
      />

      {/* ==================== SECTION 1: OPERATIONS-LED IMAGE HERO ==================== */}
      <section className="bg-saas-mesh border-b border-[#B0D8EB]/35 pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <h1 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#172B3A] sm:text-5xl lg:text-[58px]">
              Moving Logistics{' '}
              <span className="text-[#FF641C]">Forward.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#687783] sm:text-lg">
              Smart, reliable and seamless logistics solutions connecting
              businesses to opportunities. STEDEX delivers efficiency,
              transparency and trust at every step.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF641C] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(23,43,58,0.22)] transition-colors duration-200 hover:bg-[#e85512] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641C] focus-visible:ring-offset-2"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/contact#quote"
                className="inline-flex items-center rounded-full border border-[#172B3A]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#172B3A] transition-colors duration-200 hover:border-[#FF641C] hover:text-[#FF641C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641C] focus-visible:ring-offset-2"
              >
                Get a Quote
              </Link>
            </div>

            <p className="pt-1 text-sm font-medium text-[#687783]">
              <span className="text-[#172B3A]">Bangalore, India</span>
              <span aria-hidden="true" className="mx-2 text-[#B0D8EB]">/</span>
              Global freight coordination
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[24px] border border-[#B0D8EB]/45 bg-white p-2 shadow-[0_22px_54px_-34px_rgba(23,43,58,0.3)]">
              <img
                src={IMAGES.heroTruck}
                alt="Freight truck inside a bright logistics hub"
                fetchPriority="high"
                className="aspect-[1.45] w-full rounded-[18px] object-cover object-center sm:aspect-[1.65] lg:aspect-[1.3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 2: 4-STEP LOGISTICS PROCESS ==================== */}
      <section className="bg-saas-mesh py-20 sm:py-24 border-b border-[#B0D8EB]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-xl text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl">
                From Pickup to Proof of Delivery
              </h2>
              <p className="max-w-md text-sm text-[#687783]">
                Four clear operational stages keep every consignment accountable from origin dock to final handover.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES_DATA.map((step, idx) => {
              const Icon = PROCESS_ICONS[idx] || Truck;
              return (
                <Reveal key={step.code} delay={idx * 0.04}>
                  <div className="glass-card flex h-full flex-col justify-between rounded-2xl bg-white/90 p-6">
                    <div>
                      <div className="mb-5 flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2F8FC] text-[#FF641C]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="text-xs font-bold tracking-widest text-[#FF641C] tabular-nums">
                          {step.number}
                        </span>
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#687783] mb-1">
                        {step.code}
                      </p>
                      <h3 className="text-lg font-bold text-[#172B3A] mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#687783]">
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
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#B0D8EB]/45 shadow-[0_20px_50px_-28px_rgba(23,43,58,0.14)]">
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
                <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl lg:leading-[1.16]">
                  Logistics Built Around Your Business.
                </h2>
              </Reveal>

              <p className="text-base leading-relaxed text-[#687783]">
                Headquartered in{' '}
                <strong className="font-semibold text-[#172B3A]">
                  Bangalore, Karnataka
                </strong>
                , {BRAND.legalName} brings clarity, structured planning, and modern execution to commercial transportation and warehousing.
              </p>

              <p className="text-base leading-relaxed text-[#687783]">
                From scheduled line-haul dispatches to organized hub staging and urban last-mile delivery, we build operations that keep your supply chain predictable and transparent.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-1">
                {PLACEHOLDER_STATS.map((stat, idx) => (
                  <div
                    key={stat.id}
                    className="rounded-2xl border border-[#B0D8EB]/45 bg-[#F2F8FC]/55 p-4"
                  >
                    <p className={`text-base font-bold ${idx === 0 ? 'text-[#FF641C]' : 'text-[#172B3A]'}`}>
                      {stat.value}
                    </p>
                    <p className="text-xs font-semibold text-[#172B3A]/85">
                      {stat.label}
                    </p>
                    <p className="text-[11px] text-[#687783] mt-0.5">
                      {stat.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF641C] hover:underline"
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
      <section className="bg-gradient-to-b from-[#F2F8FC]/80 to-white py-20 sm:py-24 border-y border-[#B0D8EB]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-xl text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl">
                End-to-End Cargo &amp; Supply Chain Solutions
              </h2>
              <p className="max-w-md text-sm text-[#687783]">
                Modular transportation, warehousing, and custom freight workflows built for growing teams.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.03}>
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#B0D8EB]/50 bg-white p-7 transition-shadow duration-200 hover:shadow-[0_18px_40px_-20px_rgba(23,43,58,0.12)]">
                  <div>
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2F8FC] text-[#FF641C] transition-colors duration-200 group-hover:bg-[#FF641C] group-hover:text-white">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </div>

                    <h3 className="text-xl font-bold text-[#172B3A] mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#687783]">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F5F7F9]">
                    <Link
                      to={`/services#${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#172B3A] transition-colors group-hover:text-[#FF641C]"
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

      {/* ==================== SECTION 5: INTERACTIVE NETWORK EXPLORER ==================== */}
      <NetworkExplorerSection />

      {/* ==================== SECTION 6: WHY CHOOSE STEDEX? ==================== */}
      <section className="bg-[#F2F8FC]/55 py-20 sm:py-24 border-t border-[#B0D8EB]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-xl text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl">
                Why Businesses Move With STEDEX.
              </h2>
              <p className="max-w-md text-sm text-[#687783]">
                {BRAND.altHeadline} Built on operational discipline, transparent updates, and adaptable logistics planning.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_DATA.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.03}>
                <div className="h-full rounded-2xl border border-[#B0D8EB]/50 bg-white p-7">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2F8FC] text-[#FF641C]">
                    <ServiceIcon name={item.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#172B3A] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#687783]">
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
