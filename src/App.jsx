import React, { lazy, Suspense } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Link,
} from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));

function NotFoundPage() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-28 pb-20 text-center bg-gradient-to-b from-white to-[#F2F8FC] dark:from-[#0B1520] dark:to-[#112030]">
      <span className="rounded-full bg-[#155EEF]/12 dark:bg-[#60A5FA]/15 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#155EEF] dark:text-[#60A5FA]">
        404 — Route Not Found
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-[#172B3A] dark:text-white sm:text-5xl">
        This Shipment Route Doesn&apos;t Exist
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#687783] dark:text-[#A8BDCF]">
        Let&apos;s get you back on track to STEDEX&apos;s main logistics hub.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center rounded-full bg-[#155EEF] px-7 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#0E46BA]"
      >
        Back to Home
      </Link>
    </section>
  );
}

function RouteSuspenseFallback() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative flex min-h-[60vh] items-center justify-center pt-28">
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? { opacity: 0.7 } : { scaleX: 0.15, opacity: 0.9 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { scaleX: 0.85, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#155EEF] via-[#60A5FA] to-[#B0D8EB]"
      />
      <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#B0D8EB] dark:border-[#254156] border-t-[#155EEF] dark:border-t-[#60A5FA]" />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const handleExitComplete = () => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  return (
    <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
      <motion.div
        key={location.pathname}
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] },
        }}
        exit={
          shouldReduceMotion
            ? { opacity: 0, transition: { duration: 0.12 } }
            : { opacity: 0, y: -6, transition: { duration: 0.15, ease: [0.4, 0, 1, 1] } }
        }
      >
        <Suspense fallback={<RouteSuspenseFallback />}>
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
      <ThemeProvider>
        <BrowserRouter>
          <div className="flex min-h-screen flex-col bg-white dark:bg-[#0B1520] text-[#172B3A] dark:text-[#F2F8FC] transition-colors duration-250">
            <Navbar />
            <main className="flex-1">
              <AnimatedRoutes />
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
}
