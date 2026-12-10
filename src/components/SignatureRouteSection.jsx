import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion';
import { MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import { MILESTONES_DATA } from '../data/siteConfig';
import { MilestoneIllustration } from './MilestoneIllustrations';

// Desktop graceful sweeping diagonal highway corridor
const DESKTOP_PATH_D =
  'M 68 68 C 158 68, 152 168, 224 186 C 306 206, 294 294, 372 314 C 434 330, 464 374, 492 402';

// Mobile compact horizontal sweeping architectural corridor (viewBox 0 0 420 98)
const MOBILE_PATH_D =
  'M 30 62 C 95 22, 148 24, 210 52 C 272 80, 326 76, 390 34';

/**
 * Precision top-down / angled STEDEX logistics truck marker (faces +X at 0deg).
 */
function PrecisionTruckMarker({ scale = 1 }) {
  return (
    <g transform={`scale(${scale}) translate(-26, -14)`}>
      <rect
        x="2"
        y="4"
        width="50"
        height="24"
        rx="5"
        fill="#172B3A"
        fillOpacity="0.16"
      />
      <rect
        x="2"
        y="2"
        width="33"
        height="22"
        rx="3.5"
        fill="#FFFFFF"
        stroke="#172B3A"
        strokeWidth="1.8"
      />
      <rect x="6" y="7" width="24" height="4" rx="1.5" fill="#B0D8EB" />
      <rect x="6" y="14" width="24" height="4" rx="1.5" fill="#FF641C" />
      <rect x="35" y="8" width="2.5" height="10" fill="#172B3A" />
      <path
        d="M37 4 H46 C49.5 4 51.5 6.8 51.5 10.5 V15.5 C51.5 19.2 49.5 22 46 22 H37 V4 Z"
        fill="#172B3A"
      />
      <rect x="41.5" y="6.8" width="5.5" height="12.4" rx="2" fill="#B0D8EB" />
      <circle cx="51" cy="7.5" r="1.8" fill="#FF641C" />
      <circle cx="51" cy="18.5" r="1.8" fill="#FF641C" />
    </g>
  );
}

export default function SignatureRouteSection() {
  const shouldReduceMotion = useReducedMotion();

  // Desktop refs & state
  const desktopContainerRef = useRef(null);
  const desktopPathRef = useRef(null);
  const [desktopTotalLen, setDesktopTotalLen] = useState(0);
  const [milestonePoints, setMilestonePoints] = useState([]);
  const [truckState, setTruckState] = useState({ x: 68, y: 68, angle: 0 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);

  // Mobile refs & state
  const mobileContainerRef = useRef(null);
  const mobilePathRef = useRef(null);
  const mobileCardRefs = useRef([]);
  const [mobileTotalLen, setMobileTotalLen] = useState(0);
  const [mobileMilestonePoints, setMobileMilestonePoints] = useState([]);
  const [mobileTruckState, setMobileTruckState] = useState({ x: 30, y: 62, angle: -24 });
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const [mobileProgressPercent, setMobileProgressPercent] = useState(0);

  const { scrollYProgress: desktopRaw } = useScroll({
    target: desktopContainerRef,
    offset: ['start start', 'end end'],
  });
  const desktopSmooth = useSpring(desktopRaw, {
    stiffness: 110,
    damping: 22,
    restDelta: 0.001,
  });

  const { scrollYProgress: mobileRaw } = useScroll({
    target: mobileContainerRef,
    offset: ['start 70%', 'end 55%'],
  });
  const mobileSmooth = useSpring(mobileRaw, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const measurePaths = () => {
      if (desktopPathRef.current) {
        const len = desktopPathRef.current.getTotalLength();
        setDesktopTotalLen(len);
        const pts = MILESTONES_DATA.map((m) => {
          const pt = desktopPathRef.current.getPointAtLength(m.threshold * len);
          return { x: pt.x, y: pt.y };
        });
        setMilestonePoints(pts);

        const initialProgress = shouldReduceMotion ? 0.9 : 0.04;
        const startPt = desktopPathRef.current.getPointAtLength(initialProgress * len);
        const nextPt = desktopPathRef.current.getPointAtLength(
          Math.min(len, initialProgress * len + 4)
        );
        const angle = (Math.atan2(nextPt.y - startPt.y, nextPt.x - startPt.x) * 180) / Math.PI;
        setTruckState({ x: startPt.x, y: startPt.y, angle });
      }

      if (mobilePathRef.current) {
        const mLen = mobilePathRef.current.getTotalLength();
        setMobileTotalLen(mLen);
        const mPts = MILESTONES_DATA.map((m) => {
          const pt = mobilePathRef.current.getPointAtLength(m.threshold * mLen);
          return { x: pt.x, y: pt.y };
        });
        setMobileMilestonePoints(mPts);

        const mInitial = shouldReduceMotion ? 0.9 : 0.05;
        const mStart = mobilePathRef.current.getPointAtLength(mInitial * mLen);
        const mNext = mobilePathRef.current.getPointAtLength(Math.min(mLen, mInitial * mLen + 4));
        const mAngle = (Math.atan2(mNext.y - mStart.y, mNext.x - mStart.x) * 180) / Math.PI;
        setMobileTruckState({ x: mStart.x, y: mStart.y, angle: mAngle });
      }
    };

    measurePaths();
    window.addEventListener('resize', measurePaths);
    return () => window.removeEventListener('resize', measurePaths);
  }, [shouldReduceMotion]);

  useMotionValueEvent(desktopSmooth, 'change', (latest) => {
    if (!desktopPathRef.current || desktopTotalLen === 0 || shouldReduceMotion) return;

    const clamped = Math.max(0.02, Math.min(0.96, latest));
    const currentDist = clamped * desktopTotalLen;
    const lookAheadDist = Math.min(desktopTotalLen, currentDist + 4);
    const lookBehindDist = Math.max(0, currentDist - 4);

    const pt = desktopPathRef.current.getPointAtLength(currentDist);
    const p1 = desktopPathRef.current.getPointAtLength(lookBehindDist);
    const p2 = desktopPathRef.current.getPointAtLength(lookAheadDist);
    const angle = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI;

    setTruckState({ x: pt.x, y: pt.y, angle });
    setProgressPercent(Math.round(clamped * 100));

    let nextIdx = 0;
    for (let i = 0; i < MILESTONES_DATA.length; i++) {
      if (clamped >= MILESTONES_DATA[i].threshold - 0.04) {
        nextIdx = i;
      }
    }
    setActiveIndex(nextIdx);
  });

  useMotionValueEvent(mobileSmooth, 'change', (latest) => {
    if (!mobilePathRef.current || mobileTotalLen === 0 || shouldReduceMotion) return;

    const clamped = Math.max(0.02, Math.min(0.96, latest));
    const currentDist = clamped * mobileTotalLen;
    const p1 = mobilePathRef.current.getPointAtLength(Math.max(0, currentDist - 4));
    const p2 = mobilePathRef.current.getPointAtLength(Math.min(mobileTotalLen, currentDist + 4));
    const pt = mobilePathRef.current.getPointAtLength(currentDist);
    const angle = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI;

    setMobileTruckState({ x: pt.x, y: pt.y, angle });
    setMobileProgressPercent(Math.round(clamped * 100));

    let nextIdx = 0;
    for (let i = 0; i < MILESTONES_DATA.length; i++) {
      if (clamped >= MILESTONES_DATA[i].threshold - 0.05) {
        nextIdx = i;
      }
    }
    setMobileActiveIndex(nextIdx);
  });

  const jumpToMilestone = (idx) => {
    if (!desktopContainerRef.current) return;
    const rect = desktopContainerRef.current.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const scrollableHeight = desktopContainerRef.current.offsetHeight - window.innerHeight;
    if (scrollableHeight <= 0) return;

    const targetRatio = MILESTONES_DATA[idx].threshold;
    window.scrollTo({
      top: containerTop + scrollableHeight * targetRatio,
      behavior: 'smooth',
    });
  };

  const jumpToMobileMilestone = (idx) => {
    const el = mobileCardRefs.current[idx];
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 225;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const activeMilestone = MILESTONES_DATA[activeIndex];
  const isDelivered = activeIndex === 3;
  const mobileActiveMilestone = MILESTONES_DATA[mobileActiveIndex];

  return (
    <section
      id="journey"
      aria-label="STEDEX Interactive Cargo Journey"
      className="relative bg-gradient-to-b from-white via-[#F2F8FC]/65 to-white border-y border-[#172B3A]/6"
    >
      {/* ==================== DESKTOP & TABLET SIDE-BY-SIDE STAGE ==================== */}
      <div
        ref={desktopContainerRef}
        className={`hidden md:block relative ${shouldReduceMotion ? 'py-20' : 'h-[310vh]'}`}
      >
        <div
          className={
            shouldReduceMotion
              ? 'mx-auto max-w-7xl px-6 lg:px-8'
              : 'sticky top-0 flex min-h-screen items-center py-20'
          }
        >
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-8 space-y-6">
            {/* Editorial Header + Stepper */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-7 bg-[#FF641C]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF641C]">
                    How Cargo Moves
                  </span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] lg:text-4xl">
                  From Pickup to Proof of Delivery
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {MILESTONES_DATA.map((m, idx) => {
                  const reached = idx <= activeIndex;
                  const current = idx === activeIndex;
                  return (
                    <button
                      key={m.code}
                      type="button"
                      onClick={() => jumpToMilestone(idx)}
                      className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                        current
                          ? 'bg-[#FF641C] text-white'
                          : reached
                          ? 'bg-white text-[#172B3A] border border-[#FF641C]/40'
                          : 'bg-white/75 text-[#687783] border border-[#172B3A]/10 hover:border-[#FF641C]/40'
                      }`}
                    >
                      <span>{m.number}</span>
                      <span className="hidden xl:inline">{m.code}</span>
                    </button>
                  );
                })}
                <span className="ml-2 text-xs font-semibold text-[#687783] tabular-nums">
                  {shouldReduceMotion ? '100%' : `${progressPercent}%`}
                </span>
              </div>
            </div>

            {/* Side-by-Side Split: Left Architectural Corridor Map | Right Milestone Showcase */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-6 relative overflow-hidden rounded-2xl bg-gradient-to-br from-white via-[#F2F8FC]/65 to-[#E6F3FA]/55 border border-[#172B3A]/10 shadow-[0_18px_46px_-22px_rgba(23,43,58,0.14)] p-5 lg:p-6 flex flex-col justify-between">
                <div className="relative z-10 flex items-center justify-between border-b border-[#172B3A]/8 pb-3 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#FF641C]" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#172B3A]">
                      Live Route Corridor
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-[#687783]">
                    Bangalore Hub → Destination
                  </span>
                </div>

                <svg
                  viewBox="0 0 560 450"
                  className="relative z-10 w-full h-auto max-h-[410px] overflow-visible"
                  fill="none"
                  role="img"
                  aria-label="Architectural STEDEX transportation corridor with four milestones"
                >
                  <g stroke="#172B3A" strokeOpacity="0.05" strokeWidth="1">
                    <line x1="0" y1="112" x2="560" y2="112" />
                    <line x1="0" y1="225" x2="560" y2="225" />
                    <line x1="0" y1="338" x2="560" y2="338" />
                    <line x1="140" y1="0" x2="140" y2="450" />
                    <line x1="280" y1="0" x2="280" y2="450" />
                    <line x1="420" y1="0" x2="420" y2="450" />
                  </g>

                  <circle cx="68" cy="68" r="46" stroke="#B0D8EB" strokeOpacity="0.45" strokeWidth="1" />
                  <circle cx="68" cy="68" r="76" stroke="#B0D8EB" strokeOpacity="0.25" strokeWidth="1" />
                  <circle cx="492" cy="402" r="46" stroke="#B0D8EB" strokeOpacity="0.45" strokeWidth="1" />

                  <path
                    d={DESKTOP_PATH_D}
                    stroke="#B0D8EB"
                    strokeOpacity="0.25"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  <path
                    ref={desktopPathRef}
                    d={DESKTOP_PATH_D}
                    stroke="#B0D8EB"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d={DESKTOP_PATH_D}
                    transform="translate(0, 10)"
                    stroke="#172B3A"
                    strokeOpacity="0.1"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                    strokeLinecap="round"
                  />
                  <motion.path
                    d={DESKTOP_PATH_D}
                    stroke="#FF641C"
                    strokeWidth="5"
                    strokeLinecap="round"
                    style={{
                      pathLength: shouldReduceMotion ? 0.94 : desktopSmooth,
                    }}
                  />

                  {MILESTONES_DATA.map((m, idx) => {
                    const pt = milestonePoints[idx];
                    if (!pt) return null;
                    const reached = idx <= activeIndex || shouldReduceMotion;
                    const isCurrent = idx === activeIndex;

                    const calloutRight = idx < 2;
                    const dx = calloutRight ? 36 : -36;
                    const dy = idx === 0 ? -18 : idx === 3 ? 18 : calloutRight ? -24 : 26;
                    const anchorX = pt.x + dx;
                    const anchorY = pt.y + dy;
                    const cardX = calloutRight ? anchorX + 6 : anchorX - 166;
                    const cardY = anchorY - 20;

                    return (
                      <g
                        key={m.code}
                        className="cursor-pointer"
                        onClick={() => jumpToMilestone(idx)}
                      >
                        <polyline
                          points={`${pt.x},${pt.y} ${anchorX},${anchorY} ${
                            calloutRight ? anchorX + 6 : anchorX - 6
                          },${anchorY}`}
                          stroke={isCurrent ? '#FF641C' : '#172B3A'}
                          strokeOpacity={isCurrent ? 0.85 : 0.25}
                          strokeWidth="1.2"
                          fill="none"
                        />

                        {isCurrent && !shouldReduceMotion && (
                          <motion.circle
                            cx={pt.x}
                            cy={pt.y}
                            r="18"
                            fill="#FF641C"
                            fillOpacity="0.18"
                            animate={{ scale: [0.88, 1.35, 0.88], opacity: [0.55, 0.12, 0.55] }}
                            transition={{ duration: 1.8, repeat: Infinity }}
                          />
                        )}

                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="8.5"
                          fill="#FFFFFF"
                          stroke={reached ? '#FF641C' : '#B0D8EB'}
                          strokeWidth="3"
                        />
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="3.2"
                          fill={reached ? '#FF641C' : '#B0D8EB'}
                        />

                        <g transform={`translate(${cardX}, ${cardY})`}>
                          <rect
                            width="160"
                            height="40"
                            rx="8"
                            fill={isCurrent ? '#172B3A' : '#FFFFFF'}
                            fillOpacity={isCurrent ? 1 : 0.94}
                            stroke={isCurrent ? '#172B3A' : reached ? '#FF641C' : '#172B3A'}
                            strokeOpacity={isCurrent ? 1 : reached ? 0.45 : 0.14}
                            strokeWidth="1"
                          />
                          <text
                            x="12"
                            y="16"
                            fontSize="9.5"
                            fontWeight="700"
                            letterSpacing="0.08em"
                            fontFamily="Poppins, sans-serif"
                            fill={isCurrent ? '#FF641C' : reached ? '#FF641C' : '#687783'}
                          >
                            STAGE {m.number}
                          </text>
                          <text
                            x="12"
                            y="31"
                            fontSize="11.5"
                            fontWeight="600"
                            fontFamily="Poppins, sans-serif"
                            fill={isCurrent ? '#FFFFFF' : '#172B3A'}
                          >
                            {m.code}
                          </text>
                        </g>
                      </g>
                    );
                  })}

                  <g transform={`translate(${truckState.x}, ${truckState.y})`}>
                    <circle r="11" fill="#FF641C" fillOpacity="0.2" />
                    <g transform={`rotate(${truckState.angle})`}>
                      <PrecisionTruckMarker scale={0.92} />
                    </g>
                  </g>
                </svg>

                <div className="relative z-10 flex items-center justify-between pt-2 border-t border-[#172B3A]/8 text-[11px] text-[#687783]">
                  <span>Click any stage or scroll to advance</span>
                  <span className="font-semibold text-[#172B3A]">
                    {activeMilestone.badge}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 glass-card-strong rounded-2xl p-6 lg:p-8 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMilestone.code}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, x: -12 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-col justify-between gap-6"
                  >
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#172B3A]/8 pb-3">
                        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF641C]">
                          Milestone {activeMilestone.number} — {activeMilestone.code}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#172B3A]">
                          {isDelivered ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#FF641C]" />
                          ) : (
                            <MapPin className="h-3.5 w-3.5 text-[#FF641C]" />
                          )}
                          {activeMilestone.badge}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-[#172B3A] lg:text-[28px] lg:leading-tight">
                        {activeMilestone.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-[#687783] lg:text-base">
                        {activeMilestone.description}
                      </p>
                    </div>

                    <div className="flex-1 flex flex-col justify-end gap-3">
                      <MilestoneIllustration index={activeIndex} isDelivered={isDelivered} />

                      <div className="flex items-center justify-between pt-1 text-xs font-medium text-[#687783]">
                        {isDelivered ? (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#FF641C]">
                            <Sparkles className="h-4 w-4" />
                            Destination reached — Delivery confirmed
                          </span>
                        ) : (
                          <span>
                            Scroll to advance route ({activeIndex + 1} of {MILESTONES_DATA.length})
                          </span>
                        )}
                        <span className="font-semibold text-[#172B3A] tabular-nums">
                          {activeMilestone.number} / 0{MILESTONES_DATA.length}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== MOBILE STICKY ARCHITECTURAL CORRIDOR + MILESTONES ==================== */}
      <div ref={mobileContainerRef} className="md:hidden px-4 py-14 sm:px-6">
        <div className="mb-6 space-y-2">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-6 bg-[#FF641C]" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF641C]">
              How Cargo Moves
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[#172B3A] sm:text-3xl">
            From Pickup to Proof of Delivery
          </h2>
          <p className="text-sm text-[#687783]">
            Scroll to follow the STEDEX fleet along the route corridor.
          </p>
        </div>

        {/* Sticky Mini Architectural Corridor Map (Zero Distortion) */}
        <div className="sticky top-[70px] z-20 mb-6 rounded-2xl bg-white/95 backdrop-blur-md border border-[#172B3A]/10 shadow-[0_14px_34px_-16px_rgba(23,43,58,0.18)] p-3.5">
          <div className="flex items-center justify-between border-b border-[#172B3A]/8 pb-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF641C]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#172B3A]">
                {mobileActiveMilestone.number} · {mobileActiveMilestone.code}
              </span>
            </div>
            <span className="text-[11px] font-semibold text-[#687783] tabular-nums">
              {shouldReduceMotion ? '100%' : `${mobileProgressPercent}%`}
            </span>
          </div>

          <svg
            viewBox="0 0 420 98"
            className="w-full h-auto overflow-visible"
            fill="none"
            role="img"
            aria-label="Mobile STEDEX transportation corridor"
          >
            {/* Subtle cartographic grid lines */}
            <g stroke="#172B3A" strokeOpacity="0.05" strokeWidth="1">
              <line x1="0" y1="32" x2="420" y2="32" />
              <line x1="0" y1="66" x2="420" y2="66" />
              <line x1="105" y1="0" x2="105" y2="98" />
              <line x1="210" y1="0" x2="210" y2="98" />
              <line x1="315" y1="0" x2="315" y2="98" />
            </g>

            {/* Origin & Destination subtle rings */}
            <circle cx="30" cy="62" r="18" stroke="#B0D8EB" strokeOpacity="0.45" strokeWidth="1" />
            <circle cx="390" cy="34" r="18" stroke="#B0D8EB" strokeOpacity="0.45" strokeWidth="1" />

            {/* Soft corridor halo */}
            <path
              d={MOBILE_PATH_D}
              stroke="#B0D8EB"
              strokeOpacity="0.25"
              strokeWidth="14"
              strokeLinecap="round"
            />
            {/* Base powder blue route */}
            <path
              ref={mobilePathRef}
              d={MOBILE_PATH_D}
              stroke="#B0D8EB"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Progressively filled racing orange route */}
            <motion.path
              d={MOBILE_PATH_D}
              stroke="#FF641C"
              strokeWidth="4"
              strokeLinecap="round"
              style={{
                pathLength: shouldReduceMotion ? 1 : mobileSmooth,
              }}
            />

            {/* Clickable 4 Milestone Pins on the Mobile Map */}
            {MILESTONES_DATA.map((m, idx) => {
              const pt = mobileMilestonePoints[idx];
              if (!pt) return null;
              const reached = idx <= mobileActiveIndex || shouldReduceMotion;
              const isCurrent = idx === mobileActiveIndex;
              const labelY = idx === 1 || idx === 3 ? 20 : -16;

              return (
                <g
                  key={`mob-pin-${m.code}`}
                  transform={`translate(${pt.x}, ${pt.y})`}
                  className="cursor-pointer"
                  onClick={() => jumpToMobileMilestone(idx)}
                >
                  {isCurrent && !shouldReduceMotion && (
                    <motion.circle
                      r="12"
                      fill="#FF641C"
                      fillOpacity="0.18"
                      animate={{ scale: [0.85, 1.35, 0.85], opacity: [0.55, 0.12, 0.55] }}
                      transition={{ duration: 1.8, repeat: Infinity }}
                    />
                  )}
                  <circle
                    r="6"
                    fill="#FFFFFF"
                    stroke={reached ? '#FF641C' : '#B0D8EB'}
                    strokeWidth="2.5"
                  />
                  <circle r="2.2" fill={reached ? '#FF641C' : '#B0D8EB'} />
                  <text
                    x="0"
                    y={labelY}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="Poppins, sans-serif"
                    fill={isCurrent ? '#FF641C' : '#172B3A'}
                  >
                    {m.number}
                  </text>
                </g>
              );
            })}

            {/* Precision Rotating Truck */}
            <g transform={`translate(${mobileTruckState.x}, ${mobileTruckState.y})`}>
              <circle r="8" fill="#FF641C" fillOpacity="0.2" />
              <g transform={`rotate(${mobileTruckState.angle})`}>
                <PrecisionTruckMarker scale={0.62} />
              </g>
            </g>
          </svg>
        </div>

        {/* Clean Architectural Milestone Cards Below Sticky Mini-Map */}
        <div className="space-y-5">
          {MILESTONES_DATA.map((m, idx) => {
            const active = idx <= mobileActiveIndex || shouldReduceMotion;
            const isCurrent = idx === mobileActiveIndex;
            const isFinal = idx === 3;

            return (
              <motion.div
                key={m.code}
                ref={(el) => {
                  mobileCardRefs.current[idx] = el;
                }}
                initial={shouldReduceMotion ? false : { opacity: 0.78, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.38 }}
                className={`rounded-2xl p-5 transition-all duration-300 border ${
                  isCurrent
                    ? 'bg-white border-[#FF641C]/50 shadow-[0_14px_34px_-16px_rgba(23,43,58,0.16)]'
                    : active
                    ? 'bg-white border-[#172B3A]/15'
                    : 'bg-white/75 border-[#172B3A]/10'
                }`}
              >
                <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-[#172B3A]/8 pb-2.5">
                  <span
                    className={`text-xs font-bold uppercase tracking-[0.14em] ${
                      active ? 'text-[#FF641C]' : 'text-[#687783]'
                    }`}
                  >
                    Stage {m.number} — {m.code}
                  </span>
                  <span className="text-[11px] font-medium text-[#687783]">
                    {m.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#172B3A] mb-1.5">
                  {m.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#687783] mb-4">
                  {m.description}
                </p>

                <MilestoneIllustration index={idx} isDelivered={isFinal && active} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
