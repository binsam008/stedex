import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight, Truck, Warehouse, PackageCheck, SlidersHorizontal } from 'lucide-react';
import { BRAND } from '../data/siteConfig';

const SERVICE_MODES = [
  { label: 'Road Freight', value: 'Road Transportation', icon: Truck },
  { label: 'Warehousing', value: 'Warehousing & Storage', icon: Warehouse },
  { label: 'Last-Mile', value: 'Last-Mile Delivery', icon: PackageCheck },
  { label: 'Custom', value: 'Customized Logistics Solutions', icon: SlidersHorizontal },
];

const LOAD_TYPES = ['Full Truckload (FTL)', 'Part Truckload (PTL)', 'Storage / Staging'];

export default function HeroQuoteCard() {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(SERVICE_MODES[0].value);
  const [loadType, setLoadType] = useState(LOAD_TYPES[0]);
  const [pickup, setPickup] = useState('Bangalore, Karnataka');
  const [delivery, setDelivery] = useState('');

  const handleContinue = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set('service', selectedService);
    if (pickup.trim()) params.set('pickup', pickup.trim());
    if (delivery.trim()) params.set('delivery', delivery.trim());
    params.set('load', loadType);
    navigate(`/contact?${params.toString()}#quote`);
  };

  return (
    <div className="glass-card-strong rounded-2xl border border-[#172B3A]/10 bg-white p-6 sm:p-8 shadow-[0_24px_60px_-24px_rgba(23,43,58,0.16)]">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between border-b border-[#172B3A]/8 pb-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF641C]">
            Quick Route Estimator
          </span>
          <h2 className="mt-0.5 text-lg font-bold text-[#172B3A]">
            Plan Your Shipment
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2F8FC] px-3 py-1.5 text-[11px] font-semibold text-[#172B3A] border border-[#B0D8EB]/60">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF641C]" />
          Bangalore Hub
        </span>
      </div>

      <form onSubmit={handleContinue} className="space-y-5">
        {/* Service Selector */}
        <div>
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-[#687783]">
            Service Type
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {SERVICE_MODES.map((mode) => {
              const Icon = mode.icon;
              const active = selectedService === mode.value;
              return (
                <button
                  key={mode.value}
                  type="button"
                  onClick={() => setSelectedService(mode.value)}
                  className={`flex flex-col items-start gap-1.5 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#FF641C] bg-[#FF641C]/[0.06] text-[#172B3A]'
                      : 'border-[#172B3A]/10 bg-[#F5F7F9]/55 text-[#687783] hover:border-[#B0D8EB] hover:bg-white'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${active ? 'text-[#FF641C]' : 'text-[#687783]'}`}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold leading-tight">
                    {mode.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Origin & Destination Inputs */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="hero-pickup"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#687783]"
            >
              Pickup Location
            </label>
            <div className="relative">
              <MapPin
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#FF641C]"
                aria-hidden="true"
              />
              <input
                id="hero-pickup"
                type="text"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="City or industrial hub"
                className="w-full rounded-xl border border-[#172B3A]/12 bg-[#F5F7F9]/60 pl-10 pr-3.5 py-2.5 text-sm text-[#172B3A] placeholder:text-[#687783]/60 focus:border-[#FF641C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF641C]/15 transition-all"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="hero-delivery"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#687783]"
            >
              Delivery Destination
            </label>
            <div className="relative">
              <MapPin
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#172B3A]/55"
                aria-hidden="true"
              />
              <input
                id="hero-delivery"
                type="text"
                value={delivery}
                onChange={(e) => setDelivery(e.target.value)}
                placeholder="e.g. Chennai / Pune / Whitefield"
                className="w-full rounded-xl border border-[#172B3A]/12 bg-[#F5F7F9]/60 pl-10 pr-3.5 py-2.5 text-sm text-[#172B3A] placeholder:text-[#687783]/60 focus:border-[#FF641C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF641C]/15 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Load Profile Selector */}
        <div>
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-[#687783]">
            Load Format
          </span>
          <div className="flex flex-wrap gap-2">
            {LOAD_TYPES.map((type) => {
              const active = loadType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setLoadType(type)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#172B3A] text-white'
                      : 'bg-[#F2F8FC]/80 text-[#687783] border border-[#B0D8EB]/60 hover:text-[#172B3A]'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        {/* Route Summary + Submit */}
        <div className="pt-2 border-t border-[#172B3A]/8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-xs text-[#687783]">
            <p className="font-semibold text-[#172B3A]">
              {pickup.trim() || 'Origin'} → {delivery.trim() || 'Destination'}
            </p>
            <p className="mt-0.5 text-[11px]">
              {BRAND.altHeadline}
            </p>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF641C] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(255,100,28,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e85512] cursor-pointer shrink-0"
          >
            <span>Request Quote</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}
