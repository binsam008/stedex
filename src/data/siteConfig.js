/**
 * STEDEX Central Site Configuration & Content Data
 * ---------------------------------------------------------------------------
 * Replace placeholder values with verified official company metrics,
 * street address, phone, email, and coordinates before launch.
 */

export const BRAND = {
  name: 'STEDEX',
  legalName: 'STEDEX Logistics LLP',
  tagline: 'Steady Moves for Seamless Supply Chains.',
  altHeadline: 'Every Shipment. Steady. Delivered.',
  location: 'Bangalore, Karnataka, India',
  shortDesc:
    'STEDEX keeps international supply chains moving steadily through coordinated air freight, ocean shipping, and ready-to-dispatch warehousing.',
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
      'Priority air cargo that keeps time-sensitive shipments moving steadily across global trade lanes.',
    fullDesc:
      'When schedules leave zero margin for delay, STEDEX keeps your air cargo moving smoothly across international routes. From origin pickup and customs documentation to airport handling and final delivery, every stage stays aligned.',
    iconName: 'Plane',
    imageKey: 'heroBanner',
    cardTheme: 'white',
    benefits: [
      'Express and standard air cargo matched to your supply chain pace',
      'Seamless door-to-airport, airport-to-airport, and door-to-door handoffs',
      'Disciplined handling for electronics, spares, garments, and priority stock',
      'Clear flight schedules and milestone updates from pickup to arrival',
    ],
  },
  {
    id: 'sea-freight',
    slug: 'sea-freight',
    title: 'Sea Freight',
    shortDesc:
      'Predictable Full-Container-Load (FCL) and shared-container (LCL) ocean shipping connecting major ports seamlessly.',
    fullDesc:
      'Moving commercial inventory or bulk volumes across oceans requires steady coordination. STEDEX manages Full-Container-Load (FCL) and Less-than-Container-Load (LCL) sea freight with clean port handoffs and dependable sailing plans.',
    iconName: 'Ship',
    imageKey: 'heroBanner',
    cardTheme: 'soft-blue',
    benefits: [
      'Full containers (FCL) for bulk cargo and shared containers (LCL) for flexible loads',
      'Coordinated port handoffs connecting inland hubs with major global seaports',
      'Clean shipping paperwork and dependable vessel cut-off planning',
      'Sealed container protection from origin loading to destination port',
    ],
  },
  {
    id: 'warehousing-storage',
    slug: 'warehousing-storage',
    title: 'Warehousing & Storage',
    shortDesc:
      'Clean, organized storage that keeps inventory staged, consolidated, and ready for seamless dispatch.',
    fullDesc:
      'A seamless supply chain depends on steady ground staging between factory and freight. STEDEX stores pallets safely, consolidates multi-supplier cargo ahead of air or sea departures, and dispatches stock cleanly on demand.',
    iconName: 'Warehouse',
    imageKey: 'warehouseHub',
    cardTheme: 'white',
    benefits: [
      'Clean, organized pallet racks and protected storage bays',
      'Smooth cargo consolidation and deconsolidation for air and sea shipments',
      'Systematic inward checks, labeling, and rapid dispatch readiness',
      'Flexible short-term buffer staging and ongoing inventory storage',
    ],
  },
  {
    id: 'road-transportation',
    slug: 'road-transportation',
    title: 'Road & Port Transport',
    shortDesc:
      'Dependable truck links bridging your factory floor directly with airports, seaports, and distribution hubs.',
    fullDesc:
      'Steady ground connections keep air and ocean schedules unbroken. STEDEX coordinates dedicated full-truckload (FTL) and shared-load (PTL) movements so cargo leaves your dock and reaches port or airport gates on time.',
    iconName: 'Truck',
    imageKey: 'heroTruck',
    cardTheme: 'soft-blue',
    benefits: [
      'Punctual origin pickup connecting factories directly with air and sea gateways',
      'Dedicated Full-Truckload (FTL) and Part-Truckload (PTL) options',
      'Dispatch timing synchronized with flight departures and vessel cut-offs',
      'Verified loading checks and weather-protected cargo transport',
    ],
  },
  {
    id: 'freight-management',
    slug: 'freight-management',
    title: 'Freight Management',
    shortDesc:
      'One accountable team coordinating carriers, route timing, paperwork, and port handoffs without friction.',
    fullDesc:
      'Juggling separate brokers, truckers, and warehouses slows down your supply chain. STEDEX unifies air carriers, ocean lines, and storage under one steady desk—planning routes carefully and updating you at every checkpoint.',
    iconName: 'Route',
    imageKey: 'lastMile',
    cardTheme: 'white',
    benefits: [
      'Single-desk coordination linking air, sea, warehousing, and ground transit',
      'Accurate shipping paperwork for smooth airport and port clearances',
      'Balanced route planning that aligns transit speed with landed cost',
      'Consistent milestone visibility from initial booking to proof of delivery',
    ],
  },
  {
    id: 'customized-logistics',
    slug: 'customized-logistics',
    title: 'Customized Logistics',
    shortDesc:
      'Tailored air, sea, and storage workflows engineered around your recurring schedules and cargo profile.',
    fullDesc:
      'Every supply chain runs on its own rhythm. STEDEX combines air freight, sea freight, and warehousing into steady, repeatable workflows—supporting scheduled export runs, import buffer stock, and specialized cargo care.',
    iconName: 'SlidersHorizontal',
    imageKey: 'warehouseHub',
    cardTheme: 'soft-blue',
    benefits: [
      'Integrated air, sea, and storage routines built around your trade lanes',
      'Reliable weekly or monthly export and import dispatch cadences',
      'Custom packing, palletizing, and cargo handling procedures',
      'Direct planning with dedicated international logistics specialists',
    ],
  },
];

export const WHY_CHOOSE_DATA = [
  {
    title: 'Steady Execution',
    desc: 'Disciplined air and ocean freight planning that keeps cargo moving without last-minute surprises.',
    iconName: 'ShieldCheck',
  },
  {
    title: 'Schedule Discipline',
    desc: 'Dispatch windows aligned tightly with flight departures, vessel cut-offs, and your production cycle.',
    iconName: 'Clock',
  },
  {
    title: 'Unbroken Visibility',
    desc: 'Clear, proactive status updates from factory pickup through warehouse staging to final handover.',
    iconName: 'MessageSquare',
  },
  {
    title: 'Protected Storage',
    desc: 'Organized warehousing and verified loading checks keep goods safe across every stage of transit.',
    iconName: 'Lock',
  },
  {
    title: 'Seamless Scalability',
    desc: 'Move single pallets, shared LCL cargo, priority air freight, or full FCL containers as demand shifts.',
    iconName: 'Layers',
  },
  {
    title: 'One Accountable Desk',
    desc: 'Direct access to responsive operations specialists who oversee your international routes end to end.',
    iconName: 'Headset',
  },
];

export const MILESTONES_DATA = [
  {
    number: '01',
    code: 'PICKUP',
    title: 'Steady origin pickup.',
    description:
      'Our ground team collects cargo from your factory, supplier, or warehouse with verified shipping paperwork.',
    badge: 'Origin Pickup',
    threshold: 0.08,
  },
  {
    number: '02',
    code: 'WAREHOUSE',
    title: 'Seamless hub staging.',
    description:
      'Goods are inspected, stored cleanly on pallets, and consolidated ahead of flight or vessel cut-off.',
    badge: 'Hub Staging',
    threshold: 0.36,
  },
  {
    number: '03',
    code: 'AIR & SEA FREIGHT',
    title: 'Reliable global transit.',
    description:
      'Consignments move steadily across international corridors via priority air cargo or FCL/LCL sea freight.',
    badge: 'Global Transit',
    threshold: 0.64,
  },
  {
    number: '04',
    code: 'DELIVERY',
    title: 'Verified final handover.',
    description:
      'Cargo clears airport or port handoffs smoothly and arrives at destination on schedule with proof of delivery.',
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
