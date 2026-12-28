import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  Plane,
  Ship,
  Warehouse,
  ArrowRight,
  Clock,
  ShieldCheck,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import Reveal from './Reveal';

const CORE_PILLARS = [
  {
    id: 'air',
    tab: 'Air Freight',
    icon: Plane,
    region: 'Fast Global Air Cargo',
    headline: 'Time-critical shipping when every hour counts.',
    desc: 'We coordinate priority and standard air cargo from pickup to destination arrival—handling airport transfers, flight schedules, and documentation smoothly.',
    pickupDefault: 'Origin Warehouse, Bangalore',
    deliveryDefault: 'Destination International Airport / Doorstep',
    serviceDefault: 'Air Freight',
    highlights: [
      { label: 'Transit Speed', value: 'Express & Standard Air', icon: Plane },
      { label: 'Service Scope', value: 'Door-to-Airport & Door-to-Door', icon: Clock },
      { label: 'Cargo Care', value: 'Priority & High-Value Safe', icon: ShieldCheck },
    ],
  },
  {
    id: 'sea',
    tab: 'Sea Freight',
    icon: Ship,
    region: 'Global FCL & LCL Ocean Shipping',
    headline: 'Dependable container shipping across major ports.',
    desc: 'Move full containers (FCL) or shared container loads (LCL) cost-effectively worldwide, with clean port coordination and reliable sailing schedules.',
    pickupDefault: 'Origin Factory / Bangalore Hub',
    deliveryDefault: 'Destination Seaport / Warehouse',
    serviceDefault: 'Sea Freight',
    highlights: [
      { label: 'Container Modes', value: 'Full (FCL) & Shared (LCL)', icon: Ship },
      { label: 'Port Access', value: 'Major Global Sea Gateways', icon: MapPin },
      { label: 'Protection', value: 'Sealed Container Transit', icon: ShieldCheck },
    ],
  },
  {
    id: 'warehousing',
    tab: 'Warehousing',
    icon: Warehouse,
    region: 'Safe Storage & Cargo Consolidation',
    headline: 'Clean storage ready for air and sea dispatch.',
    desc: 'Hold buffer inventory, consolidate supplier shipments, and prepare pallets neatly before your scheduled flight or ocean vessel departs.',
    pickupDefault: 'Supplier / Port Inbound',
    deliveryDefault: 'STEDEX Warehouse Staging',
    serviceDefault: 'Warehousing & Storage',
    highlights: [
      { label: 'Storage Format', value: 'Clean Palletized Racking', icon: Warehouse },
      { label: 'Prep & Sorting', value: 'Air & Sea Consolidation', icon: Clock },
      { label: 'Security', value: 'Checked & Protected Stock', icon: ShieldCheck },
    ],
  },
];

function PillarCardContent({ pillar, isCenter, shouldReduceMotion }) {
  const CardIcon = pillar.icon;
  const quoteUrl = `/contact?service=${encodeURIComponent(
    pillar.serviceDefault
  )}&pickup=${encodeURIComponent(pillar.pickupDefault)}&delivery=${encodeURIComponent(
    pillar.deliveryDefault
  )}#quote`;

  // Interactive 3D hover tilt on the active center card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);

  const handlePointerMove = (e) => {
    if (!isCenter || shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      style={
        isCenter && !shouldReduceMotion
          ? { rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }
          : undefined
      }
      className={`rounded-3xl p-6 sm:p-8 lg:p-9 transition-shadow duration-300 ${
        isCenter
          ? 'glass-card-strong bg-gradient-to-br from-white via-white to-[#F2F8FC] dark:from-[#13263B] dark:via-[#112234] dark:to-[#0E1C2B] border-[#155EEF]/30 dark:border-[#60A5FA]/35 shadow-[0_28px_65px_-22px_rgba(23,43,58,0.22),0_8px_24px_-8px_rgba(21,94,239,0.16)]'
          : 'glass-card bg-white/90 dark:bg-[#112030]/85 border-[#B0D8EB]/65 dark:border-[#B0D8EB]/20 shadow-[0_18px_40px_-20px_rgba(23,43,58,0.14)]'
      }`}
    >
      {/* Top Card Header */}
      <div className="mb-6 flex items-center justify-between border-b border-[#B0D8EB]/45 dark:border-[#B0D8EB]/15 pb-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
              isCenter
                ? 'bg-[#155EEF] border-[#155EEF] text-white shadow-sm'
                : 'bg-[#F2F8FC] dark:bg-[#183047] border-[#B0D8EB]/60 dark:border-[#B0D8EB]/20 text-[#155EEF] dark:text-[#60A5FA]'
            }`}
          >
            <CardIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <span className="block text-sm font-bold text-[#172B3A] dark:text-white">
              {pillar.tab}
            </span>
            <span className="block text-xs font-medium text-[#155EEF] dark:text-[#60A5FA]">
              {pillar.region}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7 space-y-4">
          <h3 className="text-2xl font-bold leading-snug text-[#172B3A] dark:text-white sm:text-[26px]">
            {pillar.headline}
          </h3>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[#687783] dark:text-[#B8CAE0]">
            {pillar.desc}
          </p>

          <div className="pt-1">
            <Link
              to={quoteUrl}
              tabIndex={isCenter ? 0 : -1}
              className="inline-flex items-center gap-2 rounded-full bg-[#155EEF] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(21,94,239,0.5)] transition-colors duration-200 hover:bg-[#0E46BA]"
            >
              <span>Get {pillar.tab} Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="md:col-span-5 divide-y divide-[#B0D8EB]/45 dark:divide-[#B0D8EB]/15 rounded-2xl bg-white/95 dark:bg-[#0B1520]/80 px-4 border border-[#B0D8EB]/55 dark:border-[#B0D8EB]/20">
          {pillar.highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-3.5 py-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F2F8FC] dark:bg-[#172B3A] text-[#155EEF] dark:text-[#60A5FA]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#687783] dark:text-[#9BB2C7]">
                    {item.label}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#172B3A] dark:text-white truncate">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

export default function NetworkExplorerSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const shouldReduceMotion = useReducedMotion();
  const total = CORE_PILLARS.length;

  const goTo = (nextIdx) => {
    const normalized = ((nextIdx % total) + total) % total;
    setDirection(nextIdx > activeIndex ? 1 : -1);
    setActiveIndex(normalized);
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -45) {
      goTo(activeIndex + 1);
    } else if (info.offset.x > 45) {
      goTo(activeIndex - 1);
    }
  };

  return (
    <section className="overflow-x-clip py-20 sm:py-24 bg-gradient-to-b from-white via-[#F2F8FC]/45 to-white dark:from-[#0B1520] dark:via-[#0F1E2E] dark:to-[#0B1520]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl space-y-2">
              <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] dark:text-white sm:text-4xl">
                Three Core Pillars. One Seamless Supply Chain.
              </h2>
              <p className="text-sm sm:text-base text-[#687783] dark:text-[#A8BDCF]">
                See how STEDEX connects global air freight, ocean shipping, and ready-to-dispatch warehousing across international corridors.
              </p>
            </div>

            {/* Pillar Selector Tabs + Prev/Next Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 rounded-2xl border border-[#B0D8EB]/60 dark:border-[#B0D8EB]/20 bg-white dark:bg-[#112030] p-1.5 shadow-2xs">
                {CORE_PILLARS.map((pillar, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => goTo(idx)}
                      className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#172B3A] dark:bg-[#155EEF] text-white'
                          : 'text-[#687783] dark:text-[#A8BDCF] hover:text-[#155EEF] dark:hover:text-white'
                      }`}
                    >
                      {pillar.tab}
                    </button>
                  );
                })}
              </div>

              <div className="hidden md:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  aria-label="Previous service card"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B0D8EB]/70 dark:border-[#B0D8EB]/20 bg-white dark:bg-[#112030] text-[#172B3A] dark:text-white shadow-2xs transition-colors hover:border-[#155EEF] hover:text-[#155EEF] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA] cursor-pointer"
                >
                  <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  aria-label="Next service card"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B0D8EB]/70 dark:border-[#B0D8EB]/20 bg-white dark:bg-[#112030] text-[#172B3A] dark:text-white shadow-2xs transition-colors hover:border-[#155EEF] hover:text-[#155EEF] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA] cursor-pointer"
                >
                  <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ==================== DESKTOP 3D COVERFLOW SLIDING DECK ==================== */}
        <div
          className="hidden md:block relative py-4"
          style={{ perspective: '1500px' }}
        >
          <motion.div
            drag={shouldReduceMotion ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.14}
            onDragEnd={handleDragEnd}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative mx-auto flex min-h-[430px] items-center justify-center cursor-grab active:cursor-grabbing"
          >
            {CORE_PILLARS.map((pillar, idx) => {
              let offset = idx - activeIndex;
              if (offset > 1) offset -= total;
              if (offset < -1) offset += total;
              const isCenter = offset === 0;

              return (
                <motion.div
                  key={pillar.id}
                  onClick={() => {
                    if (!isCenter) goTo(idx);
                  }}
                  initial={false}
                  animate={
                    shouldReduceMotion
                      ? {
                          opacity: isCenter ? 1 : 0,
                          scale: isCenter ? 1 : 0.95,
                          x: 0,
                          rotateY: 0,
                          zIndex: isCenter ? 30 : 10,
                        }
                      : {
                          x: offset === 0 ? '0%' : offset < 0 ? '-43%' : '43%',
                          scale: isCenter ? 1 : 0.83,
                          rotateY: offset === 0 ? 0 : offset < 0 ? 22 : -22,
                          z: isCenter ? 0 : -140,
                          opacity: isCenter ? 1 : 0.68,
                          zIndex: isCenter ? 30 : 15,
                        }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 26,
                  }}
                  style={{
                    transformStyle: 'preserve-3d',
                    pointerEvents: isCenter ? 'auto' : 'auto',
                  }}
                  className={`absolute w-full max-w-[680px] ${
                    isCenter ? '' : 'cursor-pointer select-none'
                  }`}
                >
                  <PillarCardContent
                    pillar={pillar}
                    isCenter={isCenter}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* ==================== MOBILE 3D SLIDING CARD ==================== */}
        <div className="md:hidden" style={{ perspective: '1100px' }}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={CORE_PILLARS[activeIndex].id}
              custom={direction}
              drag={shouldReduceMotion ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleDragEnd}
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      opacity: 0,
                      x: direction > 0 ? 70 : -70,
                      rotateY: direction > 0 ? -18 : 18,
                      scale: 0.94,
                    }
              }
              animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : {
                      opacity: 0,
                      x: direction > 0 ? -70 : 70,
                      rotateY: direction > 0 ? 18 : -18,
                      scale: 0.94,
                    }
              }
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <PillarCardContent
                pillar={CORE_PILLARS[activeIndex]}
                isCenter
                shouldReduceMotion={shouldReduceMotion}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Indicator Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {CORE_PILLARS.map((pillar, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`dot-${pillar.id}`}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Show ${pillar.tab}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'w-8 bg-[#155EEF] dark:bg-[#60A5FA]'
                    : 'w-2 bg-[#B0D8EB] dark:bg-[#254156] hover:bg-[#155EEF]/50'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
