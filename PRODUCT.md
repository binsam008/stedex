# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **B2B Manufacturers & Industrial Suppliers:** Operations and dispatch teams moving commercial road freight, container loads, and scheduled shipments out of Bangalore, Karnataka.
- **Exporters, Importers & Global Trade Teams:** Supply chain and logistics managers evaluating freight management, port/gateway connectivity, and coordinated cross-regional cargo handoffs.

Their primary job on the site is to verify STEDEX's core logistics capabilities, understand operational workflow and reliability, and submit a quotation or route enquiry.

## Product Purpose

STEDEX Logistics LLP's public web presence introduces the company's primary logistics services—**Air Freight**, **Sea Freight (FCL & LCL)**, and **Warehousing & Storage**—supported by ground/port transport and freight management, enabling business partners to assess capabilities and request shipping quotations.

Success means qualified B2B enquiries with complete route context (service required, pickup location, delivery location, cargo details) reaching the Bangalore operations desk.

## Positioning

**Single-point accountability and milestone transparency from pickup to proof of delivery.** Headquartered in Bangalore, Karnataka, India, STEDEX coordinates road transportation, storage staging, gateway freight, and last-mile handover under one responsive operations desk rather than fragmented third-party handoffs.

## Operating Context

- **Evaluation Context:** Reviewed by supply chain, procurement, and operations stakeholders across desktop and mobile before initiating freight trials or recurring contracts.
- **Core Workflows:**
  - Reviewing six services led by STEDEX's three main pillars: **Air Freight**, **Sea Freight**, and **Warehousing & Storage**, alongside Road & Port Transport, Freight Management, and Customized Logistics.
  - Understanding the four operational stages: Pickup, Warehouse, Air & Sea Freight, and Delivery.
  - Submitting shipment quotations via `/contact#quote` (also pre-fillable via query parameters from service detail pages and the Network Explorer).
  - Resolving common operational questions via `/faq`.

## Capabilities and Constraints

- **Routes:** `/` (Home), `/about` (About), `/services` (Services), `/contact` (Contact & Quote Form), `/faq` (FAQ).
- **Enquiry Submission:** Client-side validated 8-field form wired via `src/services/contactApi.js` (`VITE_CONTACT_API_URL` environment variable for live backend integration; preview fallback when unset).
- **Global Recognition Terminology:** Copy and metadata must reflect global logistics and international trade-lane positioning—avoid domestic-only or `"Pan-India"` phrasing while retaining **Bangalore, Karnataka, India** as headquarters.
- **Confirmed Official Contact Details:**
  - **Address:** 3rd Floor, 7th Main Road, Appareddy Palya, Oppo. Ambedkar College Ground, Indiranagar, Bangalore, Karnataka – 560038, India
  - **Email:** `connect@stedexlogistics.com`
  - **Phone:** `+91 8714002443`
- **Undecided / Pending Official Facts (Do Not Fabricate):** Exact map coordinates, founding history, certifications, and quantitative fleet/SLA metrics remain editable placeholders in `src/data/siteConfig.js` until officially provided.

## Brand Commitments

- **Legal & Brand Name:** STEDEX / STEDEX Logistics LLP
- **Taglines:** `"Steady Moves for Seamless Supply Chains."` and `"Every Shipment. Steady. Delivered."`
- **Brand Personality:** Professional, modern, reliable, innovative, fast, efficient, customer-focused, and globally recognized.
- **Logo Asset:** Official interlocking geometric `"S"` mark and `STEDEX LOGISTICS LLP` lockup (`src/assets/images/stedex-logo.jpg`, rendered via `src/components/Logo.jsx`).

## Evidence on Hand

- `src/assets/images/stedex-logo.jpg` — Official STEDEX Logistics LLP logo.
- `src/assets/images/hero-banner.jpg` — Blue-centric multimodal hero banner showing Air Freight, Sea Freight, and Warehousing together.
- `src/assets/images/Skyway Over the Container Port.png` — Vertical/portrait mobile hero banner showing Air Freight, Sea Freight, and coastal Warehousing together.
- `src/assets/images/hero-branded-bg.jpg` — Branded STEDEX Logistics LLP freight truck at an international cargo port.
- `src/assets/images/hero-highway.jpg` — Highway freight truck photograph.
- `src/assets/images/hero-truck.jpg` — Studio freight truck photograph.
- `src/assets/images/warehouse-hub.png` — Warehousing and fulfillment center photograph.
- `src/assets/images/last-mile-delivery.jpg` — Urban last-mile delivery van photograph.
- **Absences (Do Not Fabricate):** No verified customer testimonials, case studies, certifications, press mentions, or exact fleet/facility counts are on hand.

## Product Principles

1. **Honest Proof Over Fabricated Claims:** Never invent company history, metrics, certifications, or contact details; keep unverified specifics visibly replaceable until confirmed.
2. **Accountability at Every Stage:** Frame capabilities around clear milestone visibility from origin pickup through final handover.
3. **Global Posture, Local Execution:** Anchor operations transparently in Bangalore, Karnataka, India while speaking to international trade standards.
4. **Frictionless Quotation Flow:** Preserve clear, validated paths from capability discovery directly into pre-filled route enquiries.

## Accessibility & Inclusion

- Supports `prefers-reduced-motion` across interactive transitions and CSS animations.
