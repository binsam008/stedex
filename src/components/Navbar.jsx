import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, ArrowUpRight, MapPin } from 'lucide-react';
import Logo from './Logo';
import { NAV_LINKS, BRAND } from '../data/siteConfig';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const isScrolled = latest > 24;
    if (isScrolled !== scrolled) {
      setScrolled(isScrolled);
    }
  });

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  // Prevent body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    const isHomeHero = location.pathname === '/';
  const useLightNav = isHomeHero && !scrolled;

  return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isHomeHero = location.pathname === '/';
  const useLightNav = isHomeHero && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav py-3'
          : 'bg-transparent py-4 md:py-5 border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          aria-label="STEDEX Home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641C] rounded-xl"
        >
          <Logo variant={useLightNav ? 'light' : 'dark'} />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path);

            const isHomeHero = location.pathname === '/';
  const useLightNav = isHomeHero && !scrolled;

  return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641C] ${
                  isActive
                    ? useLightNav
                      ? 'text-white font-semibold'
                      : 'text-[#FF641C] font-semibold'
                    : useLightNav
                    ? 'text-white/85 hover:text-white'
                    : 'text-[#172B3A]/85 hover:text-[#172B3A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-x-3 -bottom-0.5 h-[2.5px] rounded-full bg-[#FF641C]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact#quote"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#FF641C] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_-6px_rgba(255,100,28,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e85512] hover:shadow-[0_12px_26px_-6px_rgba(255,100,28,0.65)] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641C] focus-visible:ring-offset-2"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl border backdrop-blur-md shadow-sm transition-colors hover:border-[#FF641C]/60 ${
              useLightNav
                ? 'border-white/25 bg-white/12 text-white'
                : 'border-[#B0D8EB]/60 bg-white/80 text-[#172B3A] hover:text-[#FF641C]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden absolute inset-x-0 top-full border-b border-[#B0D8EB]/60 bg-white/95 backdrop-blur-xl shadow-2xl"
          >
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-2">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.path);

                const isHomeHero = location.pathname === '/';
  const useLightNav = isHomeHero && !scrolled;

  return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F2F8FC] text-[#FF641C] font-semibold border border-[#B0D8EB]/60'
                        : 'text-[#172B3A] hover:bg-[#F5F7F9]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-[#FF641C]" />}
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-[#F5F7F9] flex flex-col gap-3">
                <Link
                  to="/contact#quote"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF641C] px-5 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#e85512]"
                >
                  <span>Get a Quote</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <div className="flex items-center justify-center gap-1.5 text-xs text-[#687783]">
                  <MapPin className="h-3.5 w-3.5 text-[#FF641C]" aria-hidden="true" />
                  <span>{BRAND.location}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
