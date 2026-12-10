import React from 'react';
import {
  Truck,
  Route,
  Warehouse,
  Network,
  PackageCheck,
  SlidersHorizontal,
  ShieldCheck,
  Clock,
  MessageSquare,
  Lock,
  Layers,
  Headset,
} from 'lucide-react';

const ICON_MAP = {
  Truck,
  Route,
  Warehouse,
  Network,
  PackageCheck,
  SlidersHorizontal,
  ShieldCheck,
  Clock,
  MessageSquare,
  Lock,
  Layers,
  Headset,
};

export default function ServiceIcon({ name, className = 'w-6 h-6', strokeWidth = 1.9 }) {
  const Icon = ICON_MAP[name] || Truck;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
