import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  ArrowRight,
  Truck,
  Warehouse,
  PackageCheck,
  ShieldCheck,
  Globe,
} from 'lucide-react';
import Reveal from './Reveal';

const NETWORK_LANES = [
  {
    id: 'global',
    tab: 'Global Trade Lanes',
    region: 'International Freight & Supply Chain',
    headline: 'Connected Global Cargo Architecture',
    desc: 'End-to-end freight management, multimodal coordination, and customs-ready gateway handoffs connecting businesses worldwide with single-point accountability.',
    pickupDefault: 'Origin Logistics Hub, Bangalore',
    deliveryDefault: 'International Port / Destination Gateway',
    serviceDefault: 'Freight Management',
    highlights: [
      { label: 'Network Scope', value: 'International & Multimodal', icon: Globe },
      { label: 'Consolidation', value: 'Gateway Hub Staging', icon: Warehouse },
      { label: 'Protection', value: 'Containerized & Sealed', icon: ShieldCheck },
    ],
  },
  {
    id: 'linehaul',
    tab: 'Express Line-Haul',
    region: 'High-Volume Commercial Corridors',
    headline: 'Predictable Corridor Freight Movement',
    desc: 'Structured full-truckload (FTL) and part-truckload (PTL) transportation linking industrial parks, distribution centers, and export-import gateways.',
    pickupDefault: 'Origin Warehouse / Factory Gate',
    deliveryDefault: 'Regional Distribution Hub',
    serviceDefault: 'Road Transportation',
    highlights: [
      { label: 'Load Options', value: 'FTL & PTL Flexible', icon: Truck },
      { label: 'Schedule', value: 'Planned Express Lanes', icon: MapPin },
      { label: 'Oversight', value: 'Milestone Coordination', icon: ShieldCheck },
    ],
  },
  {
    id: 'metro',
    tab: 'Metro & Last-Mile',
    region: 'Urban Commercial & Tech-Park Distribution',
    headline: 'Agile City & Enterprise Delivery',
    desc: 'Rapid urban freight, cross-dock staging, and scheduled last-mile handover engineered for commercial hubs, retail networks, and enterprise parks.',
    pickupDefault: 'Bangalore Operations Hub',
    deliveryDefault: 'Commercial / Enterprise Receiver',
    serviceDefault: 'Last-Mile Delivery',
    highlights: [
      { label: 'Dispatch Mode', value: 'Same-Day & Scheduled', icon: PackageCheck },
      { label: 'Facility Access', value: 'Staging & Cross-Dock', icon: Warehouse },
      { label: 'Handling', value: 'Verified B2B Handover', icon: ShieldCheck },
    ],
  },
];

export default function NetworkExplorerSection() {
  const [activeId, setActiveId] = useState('global');
  const current = NETWORK_LANES.find((l) => l.id === activeId) || NETWORK_LANES[0];

  const quoteUrl = `/contact?service=${encodeURIComponent(
    current.serviceDefault
  )}&pickup=${encodeURIComponent(current.pickupDefault)}&delivery=${encodeURIComponent(
    current.deliveryDefault
  )}#quote`;

  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-xl text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl">
              Headquartered in Bangalore. Engineered for Global Trade.
            </h2>
            <p className="max-w-md text-sm text-[#687783]">
              Select an operational tier to see how STEDEX structures global freight, line-haul routing, and last-mile delivery.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="glass-card rounded-3xl bg-[#F2F8FC]/45 p-6 sm:p-10">
            {/* Clean Tab Strip */}
            <div className="mb-8 flex flex-wrap items-center gap-2 border-b border-[#B0D8EB]/45 pb-5">
              {NETWORK_LANES.map((lane) => {
                const isActive = lane.id === activeId;
                return (
                  <button
                    key={lane.id}
                    type="button"
                    onClick={() => setActiveId(lane.id)}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#172B3A] text-white'
                        : 'bg-white text-[#687783] hover:text-[#172B3A] border border-[#B0D8EB]/60'
                    }`}
                  >
                    {lane.tab}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF641C]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {current.region}
                </span>

                <h3 className="text-2xl font-bold text-[#172B3A] sm:text-3xl">
                  {current.headline}
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-[#687783]">
                  {current.desc}
                </p>

                <div className="pt-2">
                  <Link
                    to={quoteUrl}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF641C] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#e85512]"
                  >
                    <span>Plan {current.tab} Shipment</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Clean Hairline Spec List */}
              <div className="lg:col-span-5 divide-y divide-[#B0D8EB]/45 rounded-2xl bg-white px-5 border border-[#B0D8EB]/50">
                {current.highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-4 py-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2F8FC] text-[#FF641C]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#687783]">
                          {item.label}
                        </p>
                        <p className="text-sm font-bold text-[#172B3A]">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
