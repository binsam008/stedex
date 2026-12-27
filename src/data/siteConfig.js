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
    'Air freight, sea freight, and warehousing headquartered in Bangalore. Simple, reliable global cargo movement from pickup to delivery.',
  copyrightYear: new Date().getFullYear(),
};

export const CONTACT_INFO = {
  cityRegion: 'Bangalore, Karnataka, India',
  streetAddress:
    '3rd Floor, 7th Main Road, Appareddy Palya, Oppo. Ambedkar College Ground, Indiranagar, Bangalore, Karnataka – 560038, India',
  email: 'connect@stedexlogistics.com',
  phone: '+91 8714002443',
  coordinatesLabel: 'Indiranagar, Bangalore – 560038',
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

export const PLACEHOLDER_STATS = [
  {
    id: 'air',
    value: 'Air Freight',
    label: 'Priority Global Cargo',
    note: 'Fast airport-to-door transit',
  },
  {
    id: 'sea',
    value: 'Sea Freight',
    label: 'FCL & LCL Containers',
    note: 'Reliable ocean shipping',
  },
  {
    id: 'warehousing',
    value: 'Warehousing',
    label: 'Storage & Consolidation',
    note: 'Safe inventory staging',
  },
  {
    id: 'hub',
    value: 'Bangalore',
    label: 'Headquarters',
    note: 'Karnataka, India',
  },
];

export const SERVICES_DATA = [
  {
    id: 'air-freight',
    slug: 'air-freight',
    title: 'Air Freight',
    shortDesc:
      'Fast, dependable air cargo shipping for urgent shipments, high-value goods, and global time-sensitive orders.',
    fullDesc:
      'When speed matters most, STEDEX moves your cargo by air across international and regional routes. We handle pickup, export/import paperwork coordination, airport handling, and final delivery so urgent shipments arrive on time.',
    iconName: 'Plane',
    imageKey: 'heroBanner',
    cardTheme: 'white',
    benefits: [
      'Express and standard air cargo options matched to your timeline',
      'Door-to-airport, airport-to-airport, and door-to-door coordination',
      'Careful handling for electronics, spares, garments, and priority goods',
      'Clear flight schedules and milestone updates from pickup to arrival',
    ],
  },
  {
    id: 'sea-freight',
    slug: 'sea-freight',
    title: 'Sea Freight',
    shortDesc:
      'Cost-effective Full-Container-Load (FCL) and shared-container (LCL) ocean shipping connecting major global ports.',
    fullDesc:
      'Shipping larger volumes or commercial inventory worldwide? STEDEX provides reliable Full-Container-Load (FCL) and Less-than-Container-Load (LCL) sea freight—managing port handoffs, vessel bookings, and container movement smoothly.',
    iconName: 'Ship',
    imageKey: 'heroBanner',
    cardTheme: 'soft-blue',
    benefits: [
      'Full containers (FCL) for bulk cargo and shared containers (LCL) for smaller loads',
      'Direct coordination across major international seaports and inland hubs',
      'Clean documentation support and reliable sailing schedules',
      'Sealed container protection from origin loading to destination port',
    ],
  },
  {
    id: 'warehousing-storage',
    slug: 'warehousing-storage',
    title: 'Warehousing & Storage',
    shortDesc:
      'Clean, secure storage facilities to hold inventory, consolidate air and sea cargo, and dispatch orders fast.',
    fullDesc:
      'Whether you need short-term cargo consolidation before a flight or vessel departs, or ongoing inventory storage, STEDEX keeps your goods organized and protected. We check incoming stock, store pallets neatly, and prepare shipments for dispatch.',
    iconName: 'Warehouse',
    imageKey: 'warehouseHub',
    cardTheme: 'white',
    benefits: [
      'Clean, organized pallet racks and safe storage bays',
      'Cargo consolidation and deconsolidation for air and sea shipments',
      'Careful inward checks, labeling, and quick dispatch readiness',
      'Flexible short-term staging and ongoing inventory storage plans',
    ],
  },
  {
    id: 'road-transportation',
    slug: 'road-transportation',
    title: 'Road & Port Transport',
    shortDesc:
      'Reliable truck pickup and delivery connecting your factory or warehouse straight to airports and seaports.',
    fullDesc:
      'Smooth air and sea freight depends on punctual ground transport. STEDEX runs dedicated full-truckload (FTL) and shared-load (PTL) vehicles to link your business directly with airports, container ports, and regional hubs.',
    iconName: 'Truck',
    imageKey: 'heroTruck',
    cardTheme: 'soft-blue',
    benefits: [
      'First-mile pickup from factories and warehouses to airports and seaports',
      'Full trucks (FTL) and shared-load (PTL) options for regional routes',
      'Scheduled dispatch timing aligned with flight and vessel cut-offs',
      'Safe loading checks and weather-protected cargo transport',
    ],
  },
  {
    id: 'freight-management',
    slug: 'freight-management',
    title: 'Freight Management',
    shortDesc:
      'Complete shipping coordination—handling carrier bookings, route planning, and documentation in one place.',
    fullDesc:
      'Coordinating air carriers, ocean lines, and warehouses takes time. STEDEX manages the entire workflow under one accountable team—planning the best route, preparing shipping paperwork, and keeping you updated at every checkpoint.',
    iconName: 'Route',
    imageKey: 'lastMile',
    cardTheme: 'white',
    benefits: [
      'One team managing air, sea, storage, and ground transport together',
      'Clear shipping documentation and smooth port/airport handoffs',
      'Smart route planning to balance transit speed and shipping cost',
      'Regular milestone updates from booking to final proof of delivery',
    ],
  },
  {
    id: 'customized-logistics',
    slug: 'customized-logistics',
    title: 'Customized Logistics',
    shortDesc:
      'Shipping and storage plans built around your cargo size, industry rules, and delivery schedule.',
    fullDesc:
      'Every business moves different freight. STEDEX creates custom air, sea, and warehousing combinations—whether you need recurring export dispatches, import buffer storage, or special handling for sensitive cargo.',
    iconName: 'SlidersHorizontal',
    imageKey: 'warehouseHub',
    cardTheme: 'soft-blue',
    benefits: [
      'Combined air, sea, and warehousing workflows tailored to your trade lanes',
      'Recurring weekly or monthly export and import dispatch schedules',
      'Custom packing, palletizing, and handling procedures',
      'Direct planning with our Bangalore logistics specialists',
    ],
  },
];

export const WHY_CHOOSE_DATA = [
  {
    title: 'Air & Sea Expertise',
    desc: 'Coordinated global air and ocean freight backed by disciplined carrier and port planning.',
    iconName: 'ShieldCheck',
  },
  {
    title: 'On-Time Dispatch',
    desc: 'Realistic schedules aligned with flight departures, vessel cut-offs, and delivery deadlines.',
    iconName: 'Clock',
  },
  {
    title: 'Clear Updates',
    desc: 'Know where your cargo stands at every step—from warehouse pickup to final arrival.',
    iconName: 'MessageSquare',
  },
  {
    title: 'Safe Storage & Handling',
    desc: 'Clean warehousing and careful loading checks protect your goods before and during transit.',
    iconName: 'Lock',
  },
  {
    title: 'Flexible Cargo Scale',
    desc: 'Ship single pallets, LCL shared containers, priority air cargo, or full FCL containers.',
    iconName: 'Layers',
  },
  {
    title: 'Dedicated Support',
    desc: 'Talk directly to a responsive operations team in Bangalore that knows your shipments.',
    iconName: 'Headset',
  },
];

export const MILESTONES_DATA = [
  {
    number: '01',
    code: 'PICKUP',
    title: 'We collect your cargo.',
    description:
      'Our ground team picks up goods from your factory, supplier, or warehouse and checks all shipping paperwork.',
    badge: 'Origin Pickup',
    threshold: 0.08,
  },
  {
    number: '02',
    code: 'WAREHOUSE',
    title: 'We store & prepare it.',
    description:
      'Cargo is stored safely, packed on pallets, and consolidated cleanly for its scheduled flight or vessel.',
    badge: 'Hub Staging',
    threshold: 0.36,
  },
  {
    number: '03',
    code: 'AIR & SEA FREIGHT',
    title: 'We move it globally.',
    description:
      'Shipments travel smoothly via priority air freight or FCL/LCL sea freight across major international trade routes.',
    badge: 'Global Transit',
    threshold: 0.64,
  },
  {
    number: '04',
    code: 'DELIVERY',
    title: 'We deliver to destination.',
    description:
      'Cargo clears port/airport handoffs and arrives safely at its final destination with verified proof of delivery.',
    badge: 'Delivered Safely',
    threshold: 0.9,
  },
];

export const FAQ_CATEGORIES = [
  { id: 'services', title: 'Air, Sea & Warehousing' },
  { id: 'operations', title: 'Hub & Coverage' },
  { id: 'support', title: 'Quotes, Updates & Contact' },
];

export const FAQ_DATA = [
  {
    id: 'main-services',
    category: 'services',
    question: 'What are STEDEX’s main services?',
    summary: 'Air Freight, Sea Freight (FCL & LCL), and Warehousing & Storage.',
    answer:
      'STEDEX focuses primarily on Air Freight, Sea Freight (FCL and LCL), and Warehousing & Storage—supported by ground pickup, airport/port transport, and end-to-end freight coordination.',
    actionLabel: 'Explore All Services',
    actionTo: '/services',
  },
  {
    id: 'air-and-sea',
    category: 'services',
    question: 'Do you handle both Air Freight and Sea Freight?',
    summary: 'Yes — priority air cargo plus FCL and LCL ocean containers.',
    answer:
      'Yes. We arrange fast air cargo for time-sensitive shipments as well as Full-Container-Load (FCL) and shared-container (LCL) sea freight for commercial and bulk goods.',
    actionLabel: 'View Air & Sea Freight',
    actionTo: '/services#air-freight',
  },
  {
    id: 'warehousing',
    category: 'services',
    question: 'Do you offer warehousing and cargo consolidation?',
    summary: 'Yes — palletized storage, staging, and air/sea consolidation.',
    answer:
      'Yes. Our warehousing solutions cover safe palletized storage, inventory staging, order prep, and consolidating goods ahead of air or sea dispatch.',
    actionLabel: 'View Warehousing',
    actionTo: '/services#warehousing-storage',
  },
  {
    id: 'port-pickup',
    category: 'services',
    question: 'Can you handle pickup and delivery to ports or airports?',
    summary: 'Yes — ground trucks link factories directly to airports and seaports.',
    answer:
      'Yes. We provide ground truck transport connecting your factory or warehouse directly to airports, seaports, and final commercial receivers.',
    actionLabel: 'View Road & Port Transport',
    actionTo: '/services#road-transportation',
  },
  {
    id: 'location',
    category: 'operations',
    question: 'Where is STEDEX located?',
    summary: 'Headquartered in Bangalore, Karnataka, India.',
    answer:
      'STEDEX Logistics LLP is headquartered in Bangalore, Karnataka, India, connecting local businesses with global air and sea freight gateways.',
    actionLabel: 'About STEDEX',
    actionTo: '/about',
  },
  {
    id: 'get-quote',
    category: 'support',
    question: 'How do I get a shipping or warehousing quote?',
    summary: 'Submit your route and cargo details through our quick quote form.',
    answer:
      'Click "Get a Quote" in the top bar or visit the Contact page. Share your pickup point, destination, service type (Air Freight, Sea Freight, or Warehousing), and cargo details.',
    actionLabel: 'Request a Quote',
    actionTo: '/contact#quote',
  },
  {
    id: 'shipment-status',
    category: 'support',
    question: 'How can I check my shipment status?',
    summary: 'Tracked across pickup, warehouse staging, air/sea transit, and delivery.',
    answer:
      'We track cargo across pickup, warehouse staging, air/sea transit, and final delivery. Reach out to your STEDEX coordinator anytime with your consignment reference for an update.',
  },
  {
    id: 'contact-team',
    category: 'support',
    question: 'How can I contact the STEDEX team?',
    summary: 'Reach our Bangalore desk directly via the Contact page form.',
    answer:
      'Send us a message anytime through the Contact page form for air freight, sea freight, warehousing, or custom logistics enquiries.',
    actionLabel: 'Contact Us',
    actionTo: '/contact',
  },
];
