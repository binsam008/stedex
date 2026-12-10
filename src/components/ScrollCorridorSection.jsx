import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import {
  Package,
  Warehouse,
  Truck,
  PackageCheck,
  ArrowUpRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const STAGES = [
  {
    num: '01',
    tag: 'Origin Dispatch',
    title: 'Origin Pickup & Manifest Verification',
    detail:
      'Scheduled fleet arrival at your factory gate, warehouse bay, or storefront across Bangalore—verifying consignment paperwork and securing cargo before departure.',
    highlights: ['Doorstep Bay Collection', 'Digital Manifest Check'],
    icon: Package,
    surface: 'bg-white',
  },
  {
    num: '02',
    tag: 'Hub Processing',
    title: 'Hub Consolidation & Smart Staging',
    detail:
      'Clean palletized handling and systematic sorting at organized transit bays so every shipment is grouped accurately for its regional or interstate corridor.',
    highlights: ['Palletized Staging', 'Route-Ready Sorting'],
    icon: Warehouse,
    surface: 'bg-[#F2F8FC]',
  },
  {
    num: '03',
    tag: 'Line-Haul',
    title: 'Line-Haul Highway Corridors',
    detail:
      'Disciplined full-truckload (FTL) and part-truckload (PTL) transit across Karnataka and national lanes—built around realistic windows and protected cargo handling.',
    highlights: ['FTL & PTL Capacity', 'Weather-Safe Containers'],
    icon: Truck,
    surface: 'bg-white',
  },
  {
    num: '04',
    tag: 'Final Stretch',
    title: 'Last-Mile Commercial Handover',
    detail:
      'Agile urban delivery vehicles navigate business parks, retail outlets, and industrial receivers cleanly—completing the journey with verified proof of delivery.',
    highlights: ['Scheduled Time Slots', 'Verified Handover'],
    icon: PackageCheck,
    surface: 'bg-[#F2F8FC]',
  },
];

function StackingStageCard({ item, index, total, scrollYProgress, shouldReduceMotion }) {
  const Icon = item.icon;

  // Each card gently scales down as subsequent cards stack over it
  const startScaleAt = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const scale = useTransform(
    scrollYProgress,
    [startScaleAt, 1],
    [1, targetScale]
  );

  // Sticky top offset staggers slightly so stacked card tops remain visible
  const stickyTopPx = 104 + index * 18;

  return (
    <div
      className={shouldReduceMotion ? '' : 'lg:sticky'}
      style={shouldReduceMotion ? undefined : { top: `${stickyTopPx}px` }}
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { scale }}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`rounded-2xl border border-[#172B3A]/12 p-6 sm:p-8 shadow-[0_18px_45px_-22px_rgba(23,43,58,0.18)] ${item.surface}`}
      >
        <div className="mb-5 flex items-center justify-between border-b border-[#172B3A]/8 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#FF641C] border border-[#B0D8EB]/70 shadow-xs">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF641C]">
                Stage {item.num}
              </span>
              <span className="text-xs font-medium text-[#687783]">
                {item.tag}
              </span>
            </div>
          </div>

          <span className="text-2xl font-bold tracking-tight text-[#172B3A]/15 tabular-nums">
            {item.num}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-[#172B3A] mb-3">
          {item.title}
        </h3>

        <p className="text-sm sm:text-base leading-relaxed text-[#687783] mb-6">
          {item.detail}
        </p>

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          {item.highlights.map((h) => (
            <span
              key={h}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#172B3A]/10 bg-white px-3 py-1.5 text-xs font-semibold text-[#172B3A]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF641C]" />
              {h}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function ScrollCorridorSection() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 25%', 'end 80%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  const progressWidth = useTransform(smoothProgress, [0, 1], ['12%', '100%']);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const idx = Math.min(
      STAGES.length - 1,
      Math.max(0, Math.floor(latest * STAGES.length))
    );
    setActiveStage(idx);
  });

  return (
    <section
      ref={containerRef}
      aria-label="STEDEX Corridor Operations"
      className="relative bg-white py-20 sm:py-28 border-b border-[#172B3A]/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#FF641C]" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF641C]">
                  Operational Flow
                </span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl lg:leading-[1.15]">
                Seamless Movement Across Every Stage.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#687783]">
                Every operational step—from loading dock to interstate highway—works in sync so your cargo arrives intact and on schedule.
              </p>
            </div>

            {/* Live Scroll-Coupled Progress Meter */}
            <div className="rounded-2xl border border-[#172B3A]/10 bg-[#F2F8FC]/65 p-5 space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="uppercase tracking-wider text-[#687783]">
                  Active Stage
                </span>
                <span className="text-[#FF641C] tabular-nums">
                  {STAGES[activeStage].num} / 0{STAGES.length}
                </span>
              </div>

              <div className="h-1.5 w-full rounded-full bg-[#B0D8EB]/60 overflow-hidden">
                <motion.div
                  style={
                    shouldReduceMotion
                      ? { width: '100%' }
                      : { width: progressWidth }
                  }
                  className="h-full rounded-full bg-[#FF641C]"
                />
              </div>

              <div className="grid grid-cols-4 gap-2 pt-1">
                {STAGES.map((stage, idx) => {
                  const isCurrent = idx === activeStage;
                  const isPassed = idx <= activeStage;
                  return (
                    <div
                      key={stage.num}
                      className={`rounded-lg px-2 py-1.5 text-center transition-colors ${
                        isCurrent
                          ? 'bg-[#172B3A] text-white'
                          : isPassed
                          ? 'bg-white text-[#172B3A] border border-[#FF641C]/35'
                          : 'bg-white/60 text-[#687783] border border-[#172B3A]/8'
                      }`}
                    >
                      <span className="block text-[11px] font-bold tabular-nums">
                        {stage.num}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#172B3A] hover:text-[#FF641C] transition-colors"
              >
                <span>View Detailed Service Specifications</span>
                <ArrowUpRight className="h-4 w-4 text-[#FF641C]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Scroll-Stacking Depth Cards */}
          <div className="lg:col-span-7 space-y-6 lg:space-y-8">
            {STAGES.map((item, idx) => (
              <StackingStageCard
                key={item.num}
                item={item}
                index={idx}
                total={STAGES.length}
                scrollYProgress={smoothProgress}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
