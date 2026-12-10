import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import {
  Package,
  Warehouse,
  Truck,
  PackageCheck,
  ShieldCheck,
  Clock,
  MessageSquare,
  SlidersHorizontal,
} from 'lucide-react';

const TOP_CORRIDOR_CARDS = [
  {
    num: '01',
    title: 'Origin Pickup & Manifest',
    detail: 'Scheduled collection at factory gates & docks across Bangalore.',
    icon: Package,
  },
  {
    num: '02',
    title: 'Hub Consolidation',
    detail: 'Clean palletized staging and route-ready cargo sorting.',
    icon: Warehouse,
  },
  {
    num: '03',
    title: 'Line-Haul Corridors',
    detail: 'Dedicated FTL & PTL movement across Karnataka & India.',
    icon: Truck,
  },
  {
    num: '04',
    title: 'Last-Mile Handover',
    detail: 'Punctual urban distribution with verified proof of delivery.',
    icon: PackageCheck,
  },
];

const BOTTOM_CORRIDOR_CARDS = [
  {
    num: '05',
    title: 'Protected Transit',
    detail: 'Structured loading checks and weather-safe cargo handling.',
    icon: ShieldCheck,
  },
  {
    num: '06',
    title: 'Predictable Windows',
    detail: 'Disciplined route timing aligned with your operations.',
    icon: Clock,
  },
  {
    num: '07',
    title: 'Milestone Visibility',
    detail: 'Direct status updates from your dedicated coordinator.',
    icon: MessageSquare,
  },
  {
    num: '08',
    title: 'Custom Fleet Routing',
    detail: 'Recurring milk-runs and bespoke B2B lane architecture.',
    icon: SlidersHorizontal,
  },
];

function CorridorCard({ item, accent = false }) {
  const Icon = item.icon;
  return (
    <div
      className={`w-[248px] sm:w-[320px] shrink-0 rounded-xl border p-5 sm:p-6 transition-colors duration-200 ${
        accent
          ? 'bg-[#F2F8FC]/75 border-[#B0D8EB]/70'
          : 'bg-white border-[#172B3A]/10'
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#FF641C] border border-[#B0D8EB]/65">
          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
        </div>
        <span className="text-xs font-semibold tracking-widest text-[#687783]/70 tabular-nums">
          {item.num}
        </span>
      </div>
      <h3 className="text-base font-bold text-[#172B3A] mb-1.5">
        {item.title}
      </h3>
      <p className="text-xs sm:text-sm leading-relaxed text-[#687783]">
        {item.detail}
      </p>
    </div>
  );
}

export default function ScrollCorridorSection() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  // Opposite horizontal scroll-driven glide for the two operational lanes
  const topRowX = useTransform(smoothProgress, [0, 1], ['6%', '-18%']);
  const bottomRowX = useTransform(smoothProgress, [0, 1], ['-18%', '6%']);

  // Horizontal highway progress bar & minimalist truck glide
  const lineScaleX = useTransform(smoothProgress, [0.12, 0.88], [0, 1]);
  const truckLeft = useTransform(smoothProgress, [0.12, 0.88], ['3%', '91%']);

  return (
    <section
      ref={sectionRef}
      aria-label="STEDEX Corridor Velocity"
      className="relative overflow-hidden bg-white py-20 sm:py-24 border-b border-[#172B3A]/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#FF641C]" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF641C]">
                Corridor Velocity
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl">
              Seamless Movement Across Every Stage.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#687783]">
            Every operational step—from loading dock to interstate lane—works in sync as your cargo travels forward.
          </p>
        </div>
      </div>

      {/* Scroll-Driven Dual Horizontal Lanes + Center Highway Line */}
      <div className="space-y-6">
        {/* Top Lane (glides left on scroll) */}
        <div className="overflow-hidden">
          <motion.div
            style={shouldReduceMotion ? undefined : { x: topRowX }}
            className="flex gap-4 sm:gap-5 px-4 sm:px-8 w-max"
          >
            {TOP_CORRIDOR_CARDS.map((card, i) => (
              <CorridorCard key={card.num} item={card} accent={i % 2 === 1} />
            ))}
            {/* Repeat first two softly for wide ultrawide screens */}
            {TOP_CORRIDOR_CARDS.slice(0, 2).map((card, i) => (
              <CorridorCard
                key={`dup-top-${card.num}`}
                item={card}
                accent={i % 2 === 1}
              />
            ))}
          </motion.div>
        </div>

        {/* Center Scroll-Driven Highway Baseline + Gliding Minimal Truck */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <div className="relative h-9 flex items-center">
            {/* Powder Blue Full Track */}
            <div className="h-[3px] w-full rounded-full bg-[#B0D8EB]/60 overflow-hidden">
              <motion.div
                style={
                  shouldReduceMotion
                    ? { scaleX: 1 }
                    : { scaleX: lineScaleX, transformOrigin: 'left center' }
                }
                className="h-full w-full bg-[#FF641C]"
              />
            </div>

            {/* Minimal Side-Profile STEDEX Truck Gliding Along Track */}
            <motion.div
              style={shouldReduceMotion ? { left: '50%' } : { left: truckLeft }}
              aria-hidden="true"
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center rounded-full bg-white px-2 py-1 border border-[#172B3A]/12 shadow-sm"
            >
              <svg width="36" height="18" viewBox="0 0 48 24" fill="none">
                <rect x="2" y="4" width="26" height="14" rx="2" fill="#FFFFFF" stroke="#172B3A" strokeWidth="1.8" />
                <rect x="4" y="13" width="22" height="3.5" fill="#B0D8EB" />
                <rect x="6" y="7" width="12" height="2.5" rx="1.2" fill="#FF641C" />
                <path d="M28 7 H37 L42 12 V18 H28 V7 Z" fill="#FFFFFF" stroke="#172B3A" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M31 9.5 H36 L39 12.5 H31 V9.5 Z" fill="#B0D8EB" />
                <circle cx="10" cy="19" r="3" fill="#172B3A" />
                <circle cx="36" cy="19" r="3" fill="#172B3A" />
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Bottom Lane (glides right on scroll) */}
        <div className="overflow-hidden">
          <motion.div
            style={shouldReduceMotion ? undefined : { x: bottomRowX }}
            className="flex gap-4 sm:gap-5 px-4 sm:px-8 w-max"
          >
            {BOTTOM_CORRIDOR_CARDS.map((card, i) => (
              <CorridorCard key={card.num} item={card} accent={i % 2 === 0} />
            ))}
            {BOTTOM_CORRIDOR_CARDS.slice(0, 2).map((card, i) => (
              <CorridorCard
                key={`dup-bot-${card.num}`}
                item={card}
                accent={i % 2 === 0}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
