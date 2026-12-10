import React, { useEffect, lazy, Suspense } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Link,
} from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-28 pb-20 text-center bg-gradient-to-b from-white to-[#F2F8FC]">
      <span className="rounded-full bg-[#FF641C]/12 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#FF641C]">
        404 — Route Not Found
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-[#172B3A] sm:text-5xl">
        This Shipment Route Doesn&apos;t Exist
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#687783]">
        Let&apos;s get you back on track to STEDEX&apos;s main logistics hub.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center rounded-full bg-[#FF641C] px-7 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#e85512]"
      >
        Back to Home
      </Link>
    </section>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense
          fallback={
            <div className="flex min-h-[60vh] items-center justify-center pt-28">
              <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#B0D8EB] border-t-[#FF641C]" />
            </div>
          }
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-white text-[#172B3A]">
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
