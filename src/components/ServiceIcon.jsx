import React from 'react';
import {
  Plane,
  Ship,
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
  Plane,
  Ship,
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
  const Icon = ICON_MAP[name] || Plane;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
