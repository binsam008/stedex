import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import CTASection from '../components/CTASection';
import { FAQ_DATA } from '../data/siteConfig';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <>
      <PageMeta
        title="Frequently Asked Questions | STEDEX Logistics LLP"
        description="Answers to common questions about STEDEX logistics services, Bangalore operations, quotations, warehousing, and shipment tracking."
      />

      <PageHero
        badge="Help & Answers"
        breadcrumb="FAQ"
        title="Frequently Asked"
        highlight="Questions."
        description="Everything you need to know about shipping, warehousing, route coverage, and requesting a quote with STEDEX."
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-[#172B3A]/10 border-y border-[#172B3A]/10">
            {FAQ_DATA.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={item.question} delay={idx * 0.03}>
                  <div
                    className={`transition-colors duration-200 ${
                      isOpen ? 'bg-[#F2F8FC]/60' : 'bg-white hover:bg-[#F5F7F9]/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-6 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641C]"
                    >
                      <span className="flex items-center gap-4">
                        <span
                          className={`text-xs font-bold tracking-widest tabular-nums ${
                            isOpen ? 'text-[#FF641C]' : 'text-[#687783]/70'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-base font-semibold text-[#172B3A] sm:text-lg">
                          {item.question}
                        </span>
                      </span>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isOpen
                            ? 'bg-[#FF641C] border-[#FF641C] text-white'
                            : 'bg-white border-[#172B3A]/12 text-[#172B3A]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { height: 'auto', opacity: 1 }
                          }
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-6 pt-0 pl-13 sm:pl-14">
                            <p className="text-sm sm:text-base leading-relaxed text-[#687783]">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        headline="Still Have Questions? Talk to Our Team."
        supportingText="Reach out with your shipment details or enquiry and get a prompt, transparent response from STEDEX."
        primaryLabel="Contact Our Team"
        primaryTo="/contact"
        secondaryLabel="Get a Quote"
        secondaryTo="/contact#quote"
      />
    </>
  );
}
