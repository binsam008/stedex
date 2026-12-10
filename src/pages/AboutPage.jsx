import React from 'react';
import {
  Target,
  Eye,
  Compass,
  ShieldCheck,
  Zap,
  Users,
  Truck,
  Warehouse,
  Route,
  PackageCheck,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import ServiceIcon from '../components/ServiceIcon';
import ServiceVisual from '../components/ServiceVisual';
import CTASection from '../components/CTASection';
import {
  BRAND,
  PLACEHOLDER_STATS,
  WHY_CHOOSE_DATA,
} from '../data/siteConfig';

const CORE_VALUES = [
  {
    title: 'Reliability First',
    desc: 'Every consignment is treated as a firm commitment—executed with consistent scheduling and careful coordination.',
    icon: ShieldCheck,
  },
  {
    title: 'Speed & Precision',
    desc: 'Streamlined dispatch workflows and proactive route planning keep cargo moving without unnecessary delays.',
    icon: Zap,
  },
  {
    title: 'Complete Transparency',
    desc: 'Clear, honest communication from origin pickup to final handover builds lasting trust with every partner.',
    icon: Compass,
  },
  {
    title: 'Customer Partnership',
    desc: 'We align our transportation and storage operations around your real business timelines and growth goals.',
    icon: Users,
  },
];

const CAPABILITIES = [
  {
    title: 'Inter-City & Regional Fleet Coordination',
    desc: 'Structured full-load and part-load road movements connecting Bangalore hubs with major commercial routes.',
    icon: Truck,
  },
  {
    title: 'Organized Warehousing & Staging',
    desc: 'Clean storage, systematic pallet handling, and rapid cross-dock dispatch readiness.',
    icon: Warehouse,
  },
  {
    title: 'Multi-Lane Route Planning',
    desc: 'Thoughtful freight consolidation and lane scheduling to optimize transit predictability.',
    icon: Route,
  },
  {
    title: 'Urban Last-Mile Execution',
    desc: 'Punctual deliveries tailored for commercial zones, retail networks, and B2B destinations.',
    icon: PackageCheck,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About STEDEX Logistics LLP — Bangalore Supply Chain Partner"
        description="Learn about STEDEX Logistics LLP, a Bangalore-based logistics and transportation company committed to reliability, speed, transparency, and modern supply chain solutions."
      />

      <PageHero
        badge="About STEDEX"
        breadcrumb="About"
        title="Moving Businesses Forward With"
        highlight="Purpose & Precision."
        description="A modern Bangalore-based logistics and transportation company built around dependability, smart coordination, and customer trust."
      />

      {/* Company Introduction */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6 space-y-5">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-7 bg-[#FF641C]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF641C]">
                    Who We Are
                  </span>
                </div>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl">
                  Built in Bangalore for Modern Supply Chains
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="text-base leading-relaxed text-[#687783]">
                  Operating out of{' '}
                  <strong className="font-semibold text-[#172B3A]">
                    {BRAND.location}
                  </strong>
                  , {BRAND.legalName} bridges the gap between traditional freight movement and modern, transparent logistics execution. Behind every shipment is a business promise waiting to be fulfilled.
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="text-base leading-relaxed text-[#687783]">
                  From scheduled commercial road freight to organized warehousing and urban last-mile distribution, we keep operations straightforward, accountable, and built around your delivery schedules.
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="grid grid-cols-2 border-t border-l border-[#172B3A]/10 pt-0">
                  {PLACEHOLDER_STATS.map((stat) => (
                    <div
                      key={stat.id}
                      className="border-r border-b border-[#172B3A]/10 bg-[#F2F8FC]/40 p-4"
                    >
                      <p className="text-base font-bold text-[#FF641C]">
                        {stat.value}
                      </p>
                      <p className="text-xs font-semibold text-[#172B3A]">
                        {stat.label}
                      </p>
                      <p className="text-[11px] text-[#687783] mt-0.5">
                        {stat.note}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="overflow-hidden rounded-2xl border border-[#172B3A]/10 bg-[#F2F8FC] p-2 shadow-[0_20px_50px_-24px_rgba(23,43,58,0.18)]">
                  <ServiceVisual
                    imageKey="freightFleet"
                    alt="STEDEX logistics terminal and modern fleet operations"
                    className="aspect-[4/3] w-full rounded-xl object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Vision */}
      <section className="bg-[#F2F8FC] py-20 border-y border-[#172B3A]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl bg-white p-8 sm:p-10 border border-[#172B3A]/10">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF641C]/12 text-[#FF641C]">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF641C]">
                  Our Mission
                </span>
                <h3 className="mt-2 text-2xl font-bold text-[#172B3A]">
                  Delivering Certainty at Every Kilometre
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#687783]">
                  To empower businesses in Bangalore and across India with seamless, punctual, and transparent logistics solutions—ensuring every shipment is handled with care, precision, and accountability from pickup to final delivery.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-2xl bg-gradient-to-br from-white to-[#B0D8EB]/22 p-8 sm:p-10 border border-[#B0D8EB]/70">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#172B3A] text-[#B0D8EB]">
                  <Eye className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#172B3A]">
                  Our Vision
                </span>
                <h3 className="mt-2 text-2xl font-bold text-[#172B3A]">
                  Setting the Benchmark for Modern Logistics
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#687783]">
                  To become the most trusted logistics and supply chain partner for ambitious enterprises—recognized for technology-ready workflows, disciplined operations, and unwavering customer commitment.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Core Values */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-2.5 mb-12">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#FF641C]" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF641C]">
                  Our Core Values
                </span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl">
                Principles That Guide Every Dispatch
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.title} delay={idx * 0.05}>
                  <div className="h-full rounded-xl border border-[#172B3A]/10 bg-[#F2F8FC]/45 p-6 transition-colors duration-200 hover:bg-white hover:border-[#B0D8EB]">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#FF641C] border border-[#B0D8EB]/60">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[#172B3A] mb-2">
                      {val.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#687783]">
                      {val.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#F2F8FC] py-20 border-y border-[#172B3A]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 max-w-2xl space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#FF641C]" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF641C]">
                  Why Choose Us
                </span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl">
                Dependable Operations From End to End
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_DATA.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="flex items-start gap-4 rounded-xl bg-white p-6 border border-[#172B3A]/10 h-full">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F2F8FC] text-[#FF641C]">
                    <ServiceIcon name={item.iconName} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#172B3A] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#687783]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Logistics Capabilities */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="overflow-hidden rounded-2xl border border-[#172B3A]/10 bg-[#F2F8FC] p-2 shadow-[0_20px_50px_-24px_rgba(23,43,58,0.18)]">
                  <ServiceVisual
                    imageKey="lastMile"
                    alt="STEDEX urban delivery capabilities in Bangalore"
                    className="aspect-[4/3] w-full rounded-xl object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-7 bg-[#FF641C]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF641C]">
                    Logistics Capabilities
                  </span>
                </div>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl">
                  Structured Infrastructure for Smooth Movement
                </h2>
              </Reveal>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CAPABILITIES.map((cap, idx) => {
                  const Icon = cap.icon;
                  return (
                    <Reveal key={cap.title} delay={idx * 0.05}>
                      <div className="rounded-xl border border-[#172B3A]/10 bg-white p-5 h-full">
                        <div className="mb-2.5 flex items-center gap-2.5">
                          <Icon className="h-5 w-5 text-[#FF641C]" aria-hidden="true" />
                          <h3 className="text-sm font-bold text-[#172B3A]">
                            {cap.title}
                          </h3>
                        </div>
                        <p className="text-xs leading-relaxed text-[#687783]">
                          {cap.desc}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline="Partner With STEDEX for Dependable Logistics."
        supportingText="Connect with our Bangalore team to structure transportation and warehousing tailored to your routes."
      />
    </>
  );
}
