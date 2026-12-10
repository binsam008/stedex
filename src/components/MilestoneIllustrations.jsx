import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Package, MapPin, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * Bespoke animated SVG & UI illustrations for each of the 4 STEDEX milestones.
 */
export function MilestoneIllustration({ index, isDelivered }) {
  switch (index) {
    case 0:
      // MILESTONE 01 — PICKUP
      return (
        <div className="relative flex h-full min-h-[210px] w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#F2F8FC] to-white p-5 border border-[#B0D8EB]/50">
          <svg
            viewBox="0 0 320 180"
            className="w-full max-w-[300px] h-auto"
            fill="none"
            aria-label="Pickup milestone illustration"
          >
            {/* Facility / Customer Dock */}
            <rect x="20" y="48" width="94" height="92" rx="10" fill="#FFFFFF" stroke="#B0D8EB" strokeWidth="2" />
            <rect x="34" y="64" width="38" height="26" rx="4" fill="#F2F8FC" stroke="#B0D8EB" strokeWidth="1.5" />
            <path d="M20 48 L67 24 L114 48" fill="#B0D8EB" fillOpacity="0.45" stroke="#172B3A" strokeWidth="2" strokeLinejoin="round" />
            {/* Loading bay door */}
            <rect x="42" y="102" width="50" height="38" rx="4" fill="#172B3A" fillOpacity="0.08" />

            {/* Ground line */}
            <line x1="12" y1="140" x2="308" y2="140" stroke="#B0D8EB" strokeWidth="2.5" strokeLinecap="round" />

            {/* Animated Package moving from dock toward truck */}
            <motion.g
              initial={{ x: 0, opacity: 0.9 }}
              animate={{ x: [0, 38, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="86" y="110" width="26" height="24" rx="4" fill="#FF641C" />
              <path d="M86 118 H112 M99 110 V134" stroke="#FFFFFF" strokeWidth="1.8" />
            </motion.g>

            {/* Parked STEDEX Truck waiting at pickup */}
            <g transform="translate(158, 72)">
              {/* Cargo Box */}
              <rect x="0" y="10" width="88" height="50" rx="6" fill="#FFFFFF" stroke="#172B3A" strokeWidth="2.2" />
              <rect x="0" y="44" width="88" height="8" fill="#B0D8EB" />
              <rect x="14" y="22" width="36" height="6" rx="3" fill="#FF641C" />
              {/* Cab */}
              <path d="M88 22 H112 C118 22 124 27 126 35 L130 50 V60 H88 V22 Z" fill="#FFFFFF" stroke="#172B3A" strokeWidth="2.2" />
              <path d="M94 28 H110 C114 28 118 32 119 38 H94 V28 Z" fill="#B0D8EB" />
              {/* Wheels */}
              <circle cx="24" cy="64" r="9" fill="#172B3A" />
              <circle cx="24" cy="64" r="4" fill="#FFFFFF" />
              <circle cx="108" cy="64" r="9" fill="#172B3A" />
              <circle cx="108" cy="64" r="4" fill="#FFFFFF" />
            </g>

            {/* Origin Pin */}
            <motion.g
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle cx="67" cy="20" r="9" fill="#FF641C" />
              <circle cx="67" cy="20" r="3.5" fill="#FFFFFF" />
            </motion.g>
          </svg>
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#172B3A] border border-[#B0D8EB]/60 shadow-sm">
            <Package className="h-3.5 w-3.5 text-[#FF641C]" />
            Manifest Verified
          </span>
        </div>
      );

    case 1:
      // MILESTONE 02 — WAREHOUSE
      return (
        <div className="relative flex h-full min-h-[210px] w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#F2F8FC] to-white p-5 border border-[#B0D8EB]/50">
          <svg
            viewBox="0 0 320 180"
            className="w-full max-w-[300px] h-auto"
            fill="none"
            aria-label="Warehouse milestone illustration"
          >
            {/* Warehouse Frame */}
            <path
              d="M28 60 L160 22 L292 60 V148 H28 V60 Z"
              fill="#FFFFFF"
              stroke="#172B3A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M28 60 L160 22 L292 60" stroke="#B0D8EB" strokeWidth="6" strokeLinecap="round" />

            {/* Shelving Racks */}
            <g stroke="#B0D8EB" strokeWidth="2">
              <line x1="58" y1="74" x2="132" y2="74" />
              <line x1="58" y1="106" x2="132" y2="106" />
              <line x1="188" y1="74" x2="262" y2="74" />
              <line x1="188" y1="106" x2="262" y2="106" />
            </g>

            {/* Stacked Cargo Boxes */}
            <rect x="64" y="54" width="24" height="18" rx="3" fill="#B0D8EB" />
            <rect x="94" y="54" width="26" height="18" rx="3" fill="#172B3A" fillOpacity="0.15" />
            <rect x="64" y="86" width="28" height="18" rx="3" fill="#FF641C" fillOpacity="0.85" />
            <rect x="98" y="86" width="24" height="18" rx="3" fill="#B0D8EB" />

            <rect x="194" y="54" width="26" height="18" rx="3" fill="#172B3A" fillOpacity="0.15" />
            <rect x="226" y="54" width="24" height="18" rx="3" fill="#B0D8EB" />
            <rect x="194" y="86" width="24" height="18" rx="3" fill="#B0D8EB" />
            <rect x="224" y="86" width="28" height="18" rx="3" fill="#FF641C" />

            {/* Automated Scanner Beam */}
            <motion.line
              x1="145"
              y1="62"
              x2="175"
              y2="62"
              stroke="#FF641C"
              strokeWidth="2.5"
              strokeLinecap="round"
              animate={{ y1: [62, 134, 62], y2: [62, 134, 62] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <rect x="148" y="118" width="24" height="22" rx="3" fill="#172B3A" />
            <rect x="154" y="124" width="12" height="4" rx="1" fill="#B0D8EB" />
          </svg>
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#172B3A] border border-[#B0D8EB]/60 shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-[#FF641C]" />
            Sorted & Staged
          </span>
        </div>
      );

    case 2:
      // MILESTONE 03 — IN TRANSIT
      return (
        <div className="relative flex h-full min-h-[210px] w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#F2F8FC] to-white p-5 border border-[#B0D8EB]/50">
          <svg
            viewBox="0 0 320 180"
            className="w-full max-w-[300px] h-auto"
            fill="none"
            aria-label="In transit milestone illustration"
          >
            {/* Curved Highway Ribbon */}
            <path
              d="M16 138 C90 138, 120 76, 195 82 C248 86, 275 56, 306 48"
              stroke="#B0D8EB"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M16 138 C90 138, 120 76, 195 82 C248 86, 275 56, 306 48"
              stroke="#FF641C"
              strokeWidth="2.5"
              strokeDasharray="8 8"
              strokeLinecap="round"
              className="animate-route-dash"
            />

            {/* Speed lines */}
            <motion.g
              animate={{ x: [-8, 10, -8], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <line x1="68" y1="68" x2="104" y2="68" stroke="#FF641C" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="54" y1="80" x2="92" y2="80" stroke="#B0D8EB" strokeWidth="2.5" strokeLinecap="round" />
            </motion.g>

            {/* Moving Truck */}
            <motion.g
              transform="translate(115, 42)"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="0" y="6" width="72" height="40" rx="5" fill="#FFFFFF" stroke="#172B3A" strokeWidth="2.2" />
              <rect x="0" y="33" width="72" height="6" fill="#B0D8EB" />
              <rect x="10" y="16" width="30" height="5" rx="2.5" fill="#FF641C" />
              <path d="M72 15 H92 C97 15 102 20 104 26 L107 40 V46 H72 V15 Z" fill="#FFFFFF" stroke="#172B3A" strokeWidth="2.2" />
              <path d="M77 20 H91 C94 20 97 24 98 28 H77 V20 Z" fill="#B0D8EB" />
              <circle cx="20" cy="49" r="7.5" fill="#172B3A" />
              <circle cx="20" cy="49" r="3" fill="#FFFFFF" />
              <circle cx="89" cy="49" r="7.5" fill="#172B3A" />
              <circle cx="89" cy="49" r="3" fill="#FFFFFF" />
            </motion.g>

            {/* Telemetry Arcs */}
            <motion.circle
              cx="195"
              cy="34"
              r="12"
              stroke="#FF641C"
              strokeWidth="1.5"
              strokeOpacity="0.45"
              animate={{ scale: [0.85, 1.35, 0.85], opacity: [0.7, 0.1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <circle cx="195" cy="34" r="4" fill="#FF641C" />
          </svg>
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#172B3A] border border-[#B0D8EB]/60 shadow-sm">
            <MapPin className="h-3.5 w-3.5 text-[#FF641C]" />
            Highway Corridor Active
          </span>
        </div>
      );

    case 3:
    default:
      // MILESTONE 04 — DELIVERY + SUCCESSFUL DELIVERY ANIMATION
      return (
        <div className="relative flex h-full min-h-[210px] w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#F2F8FC] via-white to-[#FF641C]/10 p-5 border border-[#FF641C]/35">
          {/* Confetti / celebration pulses when reached */}
          {isDelivered && (
            <>
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0.6, 1.35, 1], opacity: [0, 1, 0.85] }}
                transition={{ duration: 0.7 }}
                className="pointer-events-none absolute top-4 left-6 text-[#FF641C]"
              >
                <Sparkles className="h-5 w-5" />
              </motion.div>
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0.5, 1.25, 1], opacity: [0, 1, 0.85] }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="pointer-events-none absolute top-6 right-8 text-[#B0D8EB]"
              >
                <Sparkles className="h-4 w-4" />
              </motion.div>
            </>
          )}

          <div className="flex flex-col items-center text-center gap-3">
            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-[0_12px_30px_-8px_rgba(255,100,28,0.45)] ring-4 ring-[#FF641C]/20"
            >
              <motion.span
                animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full border-2 border-[#FF641C]"
              />
              <CheckCircle2 className="h-10 w-10 text-[#FF641C]" strokeWidth={2.2} />
            </motion.div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#172B3A] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF641C]" />
                Handover Complete
              </div>
              <p className="text-sm font-semibold text-[#172B3A]">
                Cargo Delivered Safely & On Time
              </p>
              <p className="text-xs text-[#687783]">
                Proof of delivery recorded at destination
              </p>
            </div>
          </div>
        </div>
      );
  }
}
