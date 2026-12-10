import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  Navigation,
  Check,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SignatureRouteSection from '../components/SignatureRouteSection';
import ScrollCorridorSection from '../components/ScrollCorridorSection';
import Reveal from '../components/Reveal';
import ServiceIcon from '../components/ServiceIcon';
import CTASection from '../components/CTASection';
import {
  BRAND,
  PLACEHOLDER_STATS,
  SERVICES_DATA,
  WHY_CHOOSE_DATA,
} from '../data/siteConfig';
import { IMAGES } from '../data/images';

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(heroScroll, [0, 1], [0, 36]);

  const aboutImgRef = useRef(null);
  const { scrollYProgress: aboutScroll } = useScroll({
    target: aboutImgRef,
    offset: ['start end', 'end start'],
  });
  const aboutImgScale = useTransform(aboutScroll, [0, 0.5, 1], [1.06, 1, 1.04]);
  const aboutImgY = useTransform(aboutScroll, [0, 1], [-14, 14]);

  return (
    <>
      <PageMeta
        title="STEDEX Logistics LLP — Moving Logistics Forward | Bangalore"
        description="Smart, reliable and seamless logistics solutions connecting businesses to opportunities. STEDEX delivers efficiency, transparency and trust across Bangalore and India."
      />

      {/* ==================== SECTION 1: HERO ==================== */}
      <section
        ref={heroRef}
        className="relative min-h-[88vh] flex items-center overflow-hidden bg-gradient-to-br from-white via-[#F2F8FC]/85 to-[#B0D8EB]/35 pt-28 pb-16 sm:pt-32 sm:pb-24"
      >
        {/* Subtle Architectural Grid Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[6%] hidden w-px bg-[#172B3A]/[0.04] xl:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-[6%] hidden w-px bg-[#172B3A]/[0.04] xl:block"
        />

        {/* Subtle Flowing Route Line */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M -40 600 C 280 570, 440 430, 760 460 C 1040 485, 1200 290, 1490 250"
            stroke="#B0D8EB"
            strokeWidth="2"
          />
          <path
            d="M -40 600 C 280 570, 440 430, 760 460 C 1040 485, 1200 290, 1490 250"
            stroke="#FF641C"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeDasharray="10 14"
            className="animate-route-dash"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="flex items-center gap-3"
              >
                <span className="h-[2px] w-7 bg-[#FF641C]" />
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#172B3A]">
                  <MapPin className="h-3.5 w-3.5 text-[#FF641C]" aria-hidden="true" />
                  {BRAND.location}
                </span>
              </motion.div>

              <motion.h1
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06 }}
                className="text-4xl font-bold tracking-tight text-[#172B3A] sm:text-5xl lg:text-[56px] lg:leading-[1.08]"
              >
                Moving Logistics{' '}
                <span className="text-[#FF641C]">Forward.</span>
              </motion.h1>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="max-w-xl text-base leading-relaxed text-[#687783] sm:text-lg"
              >
                Smart, reliable and seamless logistics solutions connecting
                businesses to opportunities. STEDEX delivers efficiency,
                transparency and trust at every step.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#FF641C] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(255,100,28,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e85512]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/contact#quote"
                  className="inline-flex items-center gap-2 rounded-full border border-[#172B3A]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#172B3A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF641C] hover:text-[#FF641C]"
                >
                  <span>Get a Quote</span>
                </Link>
              </motion.div>

              {/* Clean Hairline Trust Strip */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.26 }}
                className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#172B3A]/10 pt-5 text-xs font-medium text-[#687783]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#FF641C]" aria-hidden="true" />
                  Road Freight &amp; Warehousing
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#FF641C]" aria-hidden="true" />
                  Supply Chain Coordination
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#FF641C]" aria-hidden="true" />
                  Last-Mile Delivery
                </span>
              </motion.div>
            </div>

            {/* Hero Visual Showcase */}
            <div className="lg:col-span-6 relative">
              <motion.div
                style={shouldReduceMotion ? undefined : { y: heroImageY }}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="overflow-hidden rounded-2xl border border-[#172B3A]/10 bg-white p-2 shadow-[0_24px_60px_-24px_rgba(23,43,58,0.22)]">
                  <img
                    src={IMAGES.heroTruck}
                    alt="STEDEX aerodynamic white logistics cargo truck"
                    className="aspect-[16/10] w-full rounded-xl object-cover"
                  />
                </div>

                {/* Grounded Glassmorphism Dispatch Card */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-5 sm:right-5 glass-card-strong rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF641C]/12 text-[#FF641C]">
                      <Navigation className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#687783]">
                        Operations Hub
                      </p>
                      <p className="text-xs font-bold text-[#172B3A]">
                        Bangalore, Karnataka
                      </p>
                    </div>
                  </div>

                  <div className="hidden sm:block h-7 w-px bg-[#172B3A]/10" />

                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#172B3A] text-[#B0D8EB]">
                      <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#172B3A]">
                        {BRAND.altHeadline}
                      </p>
                      <p className="text-[11px] text-[#687783]">
                        Milestone-tracked dispatch
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 2: SIGNATURE SCROLL-DRIVEN TRUCK ANIMATION ==================== */}
      <SignatureRouteSection />

      {/* ==================== SECTION 3: ABOUT STEDEX ==================== */}
      <section className="relative bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Logistics Photography with Subtle Scroll Parallax */}
            <div ref={aboutImgRef} className="lg:col-span-6">
              <Reveal>
                <div className="overflow-hidden rounded-2xl border border-[#172B3A]/10 bg-[#F2F8FC] p-2 shadow-[0_20px_50px_-24px_rgba(23,43,58,0.18)]">
                  <div className="overflow-hidden rounded-xl">
                    <motion.img
                      style={
                        shouldReduceMotion
                          ? undefined
                          : { scale: aboutImgScale, y: aboutImgY }
                      }
                      src={IMAGES.warehouseHub}
                      alt="Modern STEDEX warehousing and cargo handling center"
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right About Copy + Architectural Metrics Grid */}
            <div className="lg:col-span-6 space-y-6">
              <Reveal delay={0.08}>
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-7 bg-[#FF641C]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF641C]">
                    About STEDEX
                  </span>
                </div>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl lg:leading-[1.18]">
                  Logistics Built Around Your Business.
                </h2>
              </Reveal>

              <Reveal delay={0.14}>
                <p className="text-base leading-relaxed text-[#687783]">
                  Headquartered in{' '}
                  <strong className="font-semibold text-[#172B3A]">
                    Bangalore, Karnataka
                  </strong>
                  , STEDEX Logistics LLP is built to take the guesswork out of commercial freight. We pair structured route planning and disciplined cargo handling with direct, responsive coordination.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <p className="text-base leading-relaxed text-[#687783]">
                  Whether managing scheduled line-haul dispatches or urban last-mile distribution, our team operates around one clear standard: predictable timelines and complete accountability.
                </p>
              </Reveal>

              {/* Clean Architectural Grid */}
              <Reveal delay={0.22}>
                <div className="grid grid-cols-2 border-t border-l border-[#172B3A]/10 pt-0">
                  {PLACEHOLDER_STATS.map((stat) => (
                    <div
                      key={stat.id}
                      className="border-r border-b border-[#172B3A]/10 bg-[#F2F8FC]/40 p-4 sm:p-5"
                    >
                      <p className="text-base font-bold text-[#172B3A] sm:text-lg">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#172B3A]/85">
                        {stat.label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#687783]">
                        {stat.note}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.26}>
                <div className="pt-1">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF641C] hover:underline"
                  >
                    <span>Explore Our Capabilities</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 4: OUR SERVICES ==================== */}
      <section className="relative bg-[#F2F8FC] py-20 sm:py-24 border-y border-[#172B3A]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
              <div className="max-w-2xl space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-7 bg-[#FF641C]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF641C]">
                    Our Services
                  </span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl">
                  End-to-End Cargo &amp; Supply Chain Solutions
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#687783]">
                Transportation, warehousing, and custom freight workflows designed around real business schedules.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service, idx) => {
              const isSoftBlue = service.cardTheme === 'soft-blue';
              return (
                <Reveal key={service.id} delay={idx * 0.05}>
                  <motion.div
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    transition={{ duration: 0.2 }}
                    className={`group flex h-full flex-col justify-between rounded-xl p-7 border transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgba(23,43,58,0.14)] ${
                      isSoftBlue
                        ? 'bg-gradient-to-br from-white to-[#B0D8EB]/22 border-[#B0D8EB]/70'
                        : 'bg-white border-[#172B3A]/10'
                    }`}
                  >
                    <div>
                      <div className="mb-6 flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F2F8FC] text-[#FF641C] border border-[#B0D8EB]/60 transition-colors duration-200 group-hover:bg-[#FF641C] group-hover:text-white group-hover:border-[#FF641C]">
                          <ServiceIcon name={service.iconName} className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-semibold tracking-widest text-[#687783]/60">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-[#172B3A] mb-2.5">
                        {service.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#687783]">
                        {service.shortDesc}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#172B3A]/8">
                      <Link
                        to={`/services#${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#172B3A] transition-colors group-hover:text-[#FF641C]"
                      >
                        <span>Learn More</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 4.5: SCROLL-DRIVEN CORRIDOR VELOCITY ==================== */}
      <ScrollCorridorSection />

      {/* ==================== SECTION 5: WHY CHOOSE STEDEX? ==================== */}
      <section className="relative bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
              <div className="max-w-2xl space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-7 bg-[#FF641C]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF641C]">
                    The STEDEX Advantage
                  </span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl">
                  Why Businesses Move With STEDEX.
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#687783]">
                {BRAND.altHeadline} Built on operational discipline, transparent updates, and adaptable logistics planning.
              </p>
            </div>
          </Reveal>

          {/* Swiss Architectural Hairline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#172B3A]/10">
            {WHY_CHOOSE_DATA.map((item, idx) => {
              const isSoft = idx % 2 === 1;
              return (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <div
                    className={`h-full p-7 sm:p-8 border-r border-b border-[#172B3A]/10 transition-colors duration-200 hover:bg-[#F2F8FC] ${
                      isSoft ? 'bg-[#F2F8FC]/45' : 'bg-white'
                    }`}
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#FF641C] border border-[#B0D8EB]/70">
                        <ServiceIcon name={item.iconName} className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-semibold tracking-widest text-[#687783]/60">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#172B3A] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#687783]">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 6: CALL TO ACTION ==================== */}
      <CTASection />
    </>
  );
}
