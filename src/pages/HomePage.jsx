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
  const heroImgScale = useTransform(heroScroll, [0, 1], [1.02, 1.09]);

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

      {/* ==================== SECTION 1: FULL-BLEED CINEMATIC HERO ==================== */}
      <section
        ref={heroRef}
        className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#172B3A] pt-28 pb-20 sm:pt-36 sm:pb-24"
      >
        {/* Full-Bleed Highway Freight Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.img
            style={shouldReduceMotion ? undefined : { scale: heroImgScale }}
            src={IMAGES.heroHighway}
            alt="STEDEX freight truck moving cargo along a modern expressway"
            className="h-full w-full object-cover object-[64%_center]"
          />
          {/* Left-to-Right Editorial Scrim for Crisp Headline Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#172B3A]/90 via-[#172B3A]/58 via-50% to-[#172B3A]/18" />
          {/* Top Navbar Contrast Scrim */}
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#172B3A]/75 via-[#172B3A]/25 to-transparent" />
          {/* Subtle Bottom Anchoring Vignette */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#172B3A]/55 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-xl space-y-6">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex items-center gap-3"
            >
              <span className="h-[2px] w-7 bg-[#FF641C]" />
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
                <MapPin className="h-3.5 w-3.5 text-[#FF641C]" aria-hidden="true" />
                {BRAND.location}
              </span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[60px] lg:leading-[1.06]"
            >
              Moving Logistics{' '}
              <span className="text-[#FF641C]">Forward.</span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="max-w-lg text-base leading-relaxed text-white/85 sm:text-lg"
            >
              Smart, reliable and seamless logistics solutions connecting
              businesses to opportunities. STEDEX delivers efficiency,
              transparency and trust at every step.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Link
                to="/services"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#FF641C] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_32px_-8px_rgba(255,100,28,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e85512]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/contact#quote"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/12 backdrop-blur-md px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#172B3A]"
              >
                <span>Get a Quote</span>
              </Link>
            </motion.div>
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
                    className={`group flex h-full flex-col justify-between rounded-xl p-7 border transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgba(23,43,58,0.14)] ${isSoftBlue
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
                    className={`h-full p-7 sm:p-8 border-r border-b border-[#172B3A]/10 transition-colors duration-200 hover:bg-[#F2F8FC] ${isSoft ? 'bg-[#F2F8FC]/45' : 'bg-white'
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
