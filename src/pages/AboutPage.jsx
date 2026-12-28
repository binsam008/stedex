import React from 'react';
import {
  Target,
  Eye,
  Compass,
  ShieldCheck,
  Zap,
  Users,
  Plane,
  Ship,
  Warehouse,
  Truck,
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
    title: 'Global Air Freight',
    desc: 'Fast express and consolidated air cargo connecting major international airports and business hubs.',
    icon: Plane,
  },
  {
    title: 'FCL & LCL Sea Freight',
    desc: 'Reliable full-container and shared-container ocean shipping across worldwide maritime gateways.',
    icon: Ship,
  },
  {
    title: 'Organized Warehousing',
    desc: 'Clean storage, systematic pallet handling, and consolidation ahead of flight or vessel departure.',
    icon: Warehouse,
  },
  {
    title: 'Ground & Port Transport',
    desc: 'Punctual truck pickup and delivery connecting factories and warehouses directly to ports and airports.',
    icon: Truck,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About STEDEX Logistics LLP — Steady Moves for Seamless Supply Chains"
        description="STEDEX keeps international supply chains moving steadily through coordinated air freight, ocean shipping, and ready-to-dispatch warehousing."
      />

      <PageHero
        breadcrumb="About"
        title="Steady Moves for"
        highlight="Seamless Supply Chains."
        description="STEDEX keeps international supply chains moving steadily through coordinated air freight, ocean shipping, and ready-to-dispatch warehousing."
      />

      {/* Company Introduction */}
      <section className="bg-white dark:bg-[#0B1520] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6 space-y-5">
              <Reveal>
                <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] dark:text-white sm:text-4xl">
                  Built for Seamless Global Supply Chains
                </h2>
              </Reveal>
              <p className="text-base leading-relaxed text-[#687783] dark:text-[#B8CAE0]">
                Headquartered in{' '}
                <strong className="font-semibold text-[#172B3A] dark:text-white">
                  {BRAND.location}
                </strong>
                , {BRAND.legalName} is built around one clear promise:{' '}
                <strong className="font-semibold text-[#172B3A] dark:text-white">
                  Steady Moves for Seamless Supply Chains.
                </strong>{' '}
                Our core work centers on fast air cargo, dependable sea containers, and organized warehouse storage.
              </p>
              <p className="text-base leading-relaxed text-[#687783] dark:text-[#B8CAE0]">
                By connecting factory pickup, clean hub staging, and global air/sea routes under one steady desk, we remove bottlenecks and keep your supply chain flowing on schedule.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                {PLACEHOLDER_STATS.map((stat, idx) => (
                  <div
                    key={stat.id}
                    className="rounded-2xl border border-[#B0D8EB]/45 dark:border-[#B0D8EB]/20 bg-[#F2F8FC]/55 dark:bg-[#112030] p-4 sm:p-5"
                  >
                    <p className={`text-base font-bold ${idx === 0 ? 'text-[#155EEF] dark:text-[#60A5FA]' : 'text-[#172B3A] dark:text-white'}`}>
                      {stat.value}
                    </p>
                    <p className="text-xs font-semibold text-[#172B3A] dark:text-[#E2EDF8]">
                      {stat.label}
                    </p>
                    <p className="text-[11px] text-[#687783] dark:text-[#9BB2C7] mt-0.5">
                      {stat.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#B0D8EB]/45 dark:border-[#B0D8EB]/20 shadow-[0_20px_50px_-28px_rgba(23,43,58,0.14)] dark:shadow-[0_20px_50px_-28px_rgba(0,0,0,0.6)]">
                <ServiceVisual
                  imageKey="freightFleet"
                  alt="STEDEX logistics terminal and modern fleet operations"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Vision */}
      <section className="bg-[#F2F8FC]/65 dark:bg-[#0F1E2E] py-20 border-y border-[#B0D8EB]/35 dark:border-[#B0D8EB]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-[#B0D8EB]/50 dark:border-[#B0D8EB]/20 bg-white dark:bg-[#112030] p-8 sm:p-10">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2F8FC] dark:bg-[#162C44] text-[#155EEF] dark:text-[#60A5FA]">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#155EEF] dark:text-[#60A5FA]">
                  Our Mission
                </span>
                <h3 className="mt-2 text-2xl font-bold text-[#172B3A] dark:text-white">
                  Steady Execution Across Every Kilometre
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#687783] dark:text-[#B8CAE0]">
                  To keep international business supply chains running seamlessly—delivering dependable air, ocean, and storage operations with clear communication from origin pickup to final handover.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="h-full rounded-3xl border border-[#B0D8EB]/50 dark:border-[#B0D8EB]/20 bg-white dark:bg-[#112030] p-8 sm:p-10">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#172B3A] dark:bg-[#162C44] text-[#B0D8EB] dark:text-[#60A5FA]">
                  <Eye className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#172B3A] dark:text-[#B0D8EB]">
                  Our Vision
                </span>
                <h3 className="mt-2 text-2xl font-bold text-[#172B3A] dark:text-white">
                  The Steady Backbone for Modern Trade
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#687783] dark:text-[#B8CAE0]">
                  To be the logistics partner businesses rely on for calm, unbroken supply chain flow—trusted worldwide for disciplined transit timing, organized warehousing, and responsive people.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Core Values */}
      <section className="bg-white dark:bg-[#0B1520] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="mb-12 text-3xl font-bold tracking-tight text-[#172B3A] dark:text-white sm:text-4xl">
              Principles That Guide Every Dispatch
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.title} delay={idx * 0.04}>
                  <div className="h-full rounded-2xl border border-[#B0D8EB]/50 dark:border-[#B0D8EB]/20 bg-white dark:bg-[#112030] p-6">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2F8FC] dark:bg-[#162C44] text-[#155EEF] dark:text-[#60A5FA]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[#172B3A] dark:text-white mb-2">
                      {val.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#687783] dark:text-[#B8CAE0]">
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
      <section className="bg-[#F2F8FC]/65 dark:bg-[#0F1E2E] py-20 border-y border-[#B0D8EB]/35 dark:border-[#B0D8EB]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="mb-12 text-3xl font-bold tracking-tight text-[#172B3A] dark:text-white sm:text-4xl">
              Dependable Operations From End to End
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_DATA.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="flex items-start gap-4 rounded-2xl border border-[#B0D8EB]/50 dark:border-[#B0D8EB]/20 bg-white dark:bg-[#112030] p-6 h-full">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F2F8FC] dark:bg-[#162C44] text-[#155EEF] dark:text-[#60A5FA]">
                    <ServiceIcon name={item.iconName} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#172B3A] dark:text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#687783] dark:text-[#B8CAE0]">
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
      <section className="bg-white dark:bg-[#0B1520] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#B0D8EB]/45 dark:border-[#B0D8EB]/20 shadow-[0_20px_50px_-28px_rgba(23,43,58,0.14)] dark:shadow-[0_20px_50px_-28px_rgba(0,0,0,0.6)]">
                <ServiceVisual
                  imageKey="lastMile"
                  alt="STEDEX urban delivery capabilities in Bangalore"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] dark:text-white sm:text-4xl">
                  Structured Infrastructure for Smooth Movement
                </h2>
              </Reveal>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CAPABILITIES.map((cap, idx) => {
                  const Icon = cap.icon;
                  return (
                    <Reveal key={cap.title} delay={idx * 0.04}>
                      <div className="rounded-2xl border border-[#B0D8EB]/50 dark:border-[#B0D8EB]/20 bg-[#F2F8FC]/40 dark:bg-[#112030] p-5 h-full">
                        <div className="mb-2.5 flex items-center gap-2.5">
                          <Icon className="h-5 w-5 text-[#155EEF] dark:text-[#60A5FA]" aria-hidden="true" />
                          <h3 className="text-sm font-bold text-[#172B3A] dark:text-white">
                            {cap.title}
                          </h3>
                        </div>
                        <p className="text-xs leading-relaxed text-[#687783] dark:text-[#B8CAE0]">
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
        headline="Keep Every Stage of Your Supply Chain Moving Steadily."
        supportingText="Connect with our team to structure seamless global air freight, ocean shipping, and warehousing around your routes."
      />
    </>
  );
}
