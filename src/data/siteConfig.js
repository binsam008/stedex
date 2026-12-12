/**
 * STEDEX Central Site Configuration & Content Data
 * ---------------------------------------------------------------------------
 * Replace placeholder values with verified official company metrics,
 * street address, phone, email, and coordinates before launch.
 */

export const BRAND = {
  name: 'STEDEX',
  legalName: 'STEDEX Logistics LLP',
  tagline: 'Moving Logistics Forward.',
  altHeadline: 'Your Cargo. Our Commitment. Delivered.',
  location: 'Bangalore, Karnataka, India',
  shortDesc:
    'Global freight management, road transportation, warehousing, and end-to-end supply chain coordination headquartered in Bangalore.',
  copyrightYear: new Date().getFullYear(),
};

export const CONTACT_INFO = {
  cityRegion: 'Bangalore, Karnataka, India',
  // Editable placeholders until official contact details are finalized
  streetAddress: 'Street address to be updated — Bangalore, Karnataka',
  email: 'Official email — To be updated',
  phone: 'Official phone — To be updated',
  coordinatesLabel: 'Bangalore Operations Region',
  businessHours: [
    { day: 'Monday – Friday', hours: '09:00 AM – 06:30 PM IST' },
    { day: 'Saturday', hours: '09:30 AM – 04:00 PM IST' },
    { day: 'Sunday', hours: 'Scheduled Dispatch Support Only' },
  ],
  socials: [
    { label: 'LinkedIn', href: '#linkedin' },
    { label: 'X (Twitter)', href: '#x' },
    { label: 'Instagram', href: '#instagram' },
  ],
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact' },
  { label: 'FAQ', path: '/faq' },
];

/**
 * Editable operational highlights (no fabricated figures).
 */
export const PLACEHOLDER_STATS = [
  {
    id: 'coverage',
    value: 'Global Reach',
    label: 'International Trade Lanes',
    note: 'Connected freight corridors',
  },
  {
    id: 'ontime',
    value: 'FTL & Multimodal',
    label: 'Flexible Cargo Capacity',
    note: 'Scalable dispatch network',
  },
  {
    id: 'hub',
    value: 'Bangalore',
    label: 'Global Operations HQ',
    note: 'Karnataka, India',
  },
  {
    id: 'support',
    value: 'Direct Desk',
    label: 'Milestone Coordination',
    note: 'Origin through delivery',
  },
];

export const SERVICES_DATA = [
  {
    id: 'road-transportation',
    slug: 'road-transportation',
    title: 'Road Transportation',
    shortDesc:
      'Scheduled full-truckload (FTL) and part-truckload (PTL) movement linking industrial zones to major ports and commercial gateways.',
    fullDesc:
      'STEDEX runs structured, punctual road transportation built around route predictability and cargo protection. Whether moving regular commercial freight or time-bound gateway cargo out of Bangalore, our dispatch team tracks every leg from loading bay to unloading dock.',
    iconName: 'Truck',
    imageKey: 'freightFleet',
    cardTheme: 'white',
    benefits: [
      'Full-Truckload (FTL) and Part-Truckload (PTL) matching cargo volume',
      'Planned highway corridors connecting manufacturing hubs, ports, and commercial gateways',
      'Structured transit schedules with milestone updates along the route',
      'Standardized loading inspections and weather-safe tarpaulin/container protection',
    ],
  },
  {
    id: 'freight-management',
    slug: 'freight-management',
    title: 'Freight Management',
    shortDesc:
      'Coordinated dispatch planning, route consolidation, and transparent shipment oversight from origin to receipt.',
    fullDesc:
      'Managing multi-lane freight requires coordination across scheduling, consignment paperwork, and carrier timing. STEDEX consolidates your freight operations under one accountable desk so your supply chain moves smoothly without administrative friction.',
    iconName: 'Route',
    imageKey: 'heroTruck',
    cardTheme: 'soft-blue',
    benefits: [
      'Single-point coordination for inbound materials and outbound finished goods',
      'Route and load consolidation planning to cut idle transit delays',
      'Clear consignment documentation and structured status updates',
      'Adaptable capacity planning for seasonal production peaks',
    ],
  },
  {
    id: 'warehousing-storage',
    slug: 'warehousing-storage',
    title: 'Warehousing & Storage',
    shortDesc:
      'Clean, organized storage facilities with systematic pallet handling, cross-docking, and rapid dispatch readiness.',
    fullDesc:
      'Our warehousing and storage spaces support businesses that need dependable buffer stock, transit staging, and orderly fulfillment near Bangalore’s commercial zones. Every pallet and carton is logged, staged, and protected with care.',
    iconName: 'Warehouse',
    imageKey: 'warehouseHub',
    cardTheme: 'white',
    benefits: [
      'Organized racking, palletized storage, and clean staging bays',
      'Streamlined inward receiving, quality checks, and outward dispatch',
      'Short-term transit staging alongside flexible storage durations',
      'Disciplined cargo handling protocols for commercial and industrial stock',
    ],
  },
  {
    id: 'supply-chain-solutions',
    slug: 'supply-chain-solutions',
    title: 'Supply Chain Solutions',
    shortDesc:
      'Connected logistics workflows uniting supplier pickup, hub staging, line-haul transit, and regional distribution.',
    fullDesc:
      'STEDEX works closely with operations teams to align factory gates, regional staging, and line-haul movements into one predictable flow—reducing bottlenecks and keeping inventory moving on schedule.',
    iconName: 'Network',
    imageKey: 'warehouseHub',
    cardTheme: 'soft-blue',
    benefits: [
      'Integrated coordination from supplier dock to end destination',
      'Practical lane reviews focused on turnaround predictability',
      'Hub-and-spoke distribution models anchored around Bangalore',
      'Dedicated operations coordinator for recurring B2B freight',
    ],
  },
  {
    id: 'last-mile-delivery',
    slug: 'last-mile-delivery',
    title: 'Last-Mile Delivery',
    shortDesc:
      'Punctual urban and regional distribution engineered for business parks, retail stores, and B2B receivers.',
    fullDesc:
      'The final stretch shapes how your customers experience your brand. Our last-mile team navigates city corridors efficiently so consignments reach offices, retail points, and commercial complexes intact and on time.',
    iconName: 'PackageCheck',
    imageKey: 'lastMile',
    cardTheme: 'white',
    benefits: [
      'Agile city delivery vehicles suited for urban and tech-park access',
      'Scheduled time-window deliveries for B2B and commercial receivers',
      'Clear proof-of-delivery confirmation and careful handover',
      'Seamless handoff from regional hubs to final destination',
    ],
  },
  {
    id: 'customized-logistics',
    slug: 'customized-logistics',
    title: 'Customized Logistics',
    shortDesc:
      'Tailored transportation programs built around your cargo dimensions, handling needs, and delivery windows.',
    fullDesc:
      'Off-the-shelf schedules rarely suit specialized freight. STEDEX designs customized workflows—from recurring milk-runs and dedicated fleet allocations to multi-stop regional routing and project-based dispatches.',
    iconName: 'SlidersHorizontal',
    imageKey: 'freightFleet',
    cardTheme: 'soft-blue',
    benefits: [
      'Dedicated route designs and recurring milk-run collection schedules',
      'Vehicle allocation matched to load profile and cargo sensitivity',
      'Custom operating procedures for manufacturing, retail, and enterprise freight',
      'Direct planning with STEDEX specialists in Bangalore',
    ],
  },
];

export const WHY_CHOOSE_DATA = [
  {
    title: 'Reliable Transportation',
    desc: 'Consistent fleet coordination and disciplined dispatch execution that honours every shipping commitment.',
    iconName: 'ShieldCheck',
  },
  {
    title: 'On-Time Delivery',
    desc: 'Realistic route scheduling and proactive transit monitoring designed around tight commercial deadlines.',
    iconName: 'Clock',
  },
  {
    title: 'Transparent Communication',
    desc: 'Clear milestone updates from pickup confirmation through final handover—never leaving your team guessing.',
    iconName: 'MessageSquare',
  },
  {
    title: 'Secure Cargo Handling',
    desc: 'Trained loading crews and structured safety checks safeguard your freight across storage and road transit.',
    iconName: 'Lock',
  },
  {
    title: 'Flexible Logistics Solutions',
    desc: 'Adaptable load capacities and custom lane setups that scale cleanly as your shipping volume grows.',
    iconName: 'Layers',
  },
  {
    title: 'Customer-Focused Service',
    desc: 'Responsive Bangalore-based coordinators who know your routes and treat your deadlines as their own.',
    iconName: 'Headset',
  },
];

export const MILESTONES_DATA = [
  {
    number: '01',
    code: 'PICKUP',
    title: 'Every journey starts with a pickup.',
    description:
      'Our fleet arrives at your warehouse, factory, or storefront on schedule—verifying manifests, securing cargo, and initiating tracked dispatch.',
    badge: 'Origin Dispatch',
    threshold: 0.08,
  },
  {
    number: '02',
    code: 'WAREHOUSE',
    title: 'Smart handling. Secure storage.',
    description:
      'Shipments pass through organized consolidation bays with systematic scanning, careful staging, and route-ready sorting.',
    badge: 'Hub Processing',
    threshold: 0.36,
  },
  {
    number: '03',
    code: 'IN TRANSIT',
    title: 'Moving your cargo with precision.',
    description:
      'Engineered highway corridors and disciplined transit oversight keep freight moving smoothly across global and regional trade lanes.',
    badge: 'Active Corridor',
    threshold: 0.64,
  },
  {
    number: '04',
    code: 'DELIVERY',
    title: 'Your destination. Our responsibility.',
    description:
      'Punctual last-mile arrival, verified handover, and complete delivery confirmation—closing the loop with total reliability.',
    badge: 'Delivered Safely',
    threshold: 0.9,
  },
];

export const FAQ_DATA = [
  {
    question: 'What logistics services does STEDEX provide?',
    answer:
      'STEDEX offers end-to-end logistics services including Road Transportation (FTL & PTL), Freight Management, Warehousing & Storage, Supply Chain Solutions, Last-Mile Delivery, and Customized Logistics tailored to your operational schedule.',
  },
  {
    question: 'Where is STEDEX located?',
    answer:
      'STEDEX is headquartered in Bangalore, Karnataka, India. Our operations connect local industrial corridors to international freight gateways and global supply chain routes.',
  },
  {
    question: 'How can I request a logistics quotation?',
    answer:
      'You can request a tailored quote directly through our Contact page by clicking "Get a Quote" in the navigation bar. Share your pickup location, delivery destination, service required, and cargo details, and our team will respond promptly.',
  },
  {
    question: 'Do you support international and cross-regional logistics routes?',
    answer:
      'Yes. From our operations hub in Bangalore, Karnataka, India, we coordinate regional freight corridors, port/gateway connections, and international supply chain workflows tailored to your cargo requirements.',
  },
  {
    question: 'Do you provide warehousing solutions?',
    answer:
      'Yes. STEDEX provides organized warehousing, transit staging, inventory handling, and dispatch-ready storage options designed to keep goods safe and accessible.',
  },
  {
    question: 'How can I track my shipment?',
    answer:
      'Every active shipment is coordinated with clear milestone checkpoints—from pickup and hub processing to transit and final delivery. Reach out to your assigned STEDEX coordinator with your consignment reference for status updates.',
  },
  {
    question: 'Can I request customized logistics solutions?',
    answer:
      'Absolutely. We design bespoke logistics workflows for recurring B2B routes, dedicated vehicle deployments, multi-stop milk-runs, and specialized cargo schedules.',
  },
  {
    question: 'How can I contact the STEDEX team?',
    answer:
      'You can reach our Bangalore team anytime via the enquiry form on the Contact page for quotations, route discussions, and general logistics support.',
  },
];
