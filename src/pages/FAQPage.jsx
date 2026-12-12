import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus, Minus, Search } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import CTASection from '../components/CTASection';
import { FAQ_DATA } from '../data/siteConfig';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(0);
  const [query, setQuery] = useState('');
  const shouldReduceMotion = useReducedMotion();

  const filteredFaqs = FAQ_DATA.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q)
    );
  });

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
        breadcrumb="FAQ"
        title="Frequently Asked"
        highlight="Questions."
        description="Everything you need to know about shipping, warehousing, route coverage, and requesting a quote with STEDEX."
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 flex items-center gap-3 rounded-2xl border border-[#B0D8EB]/60 bg-[#F2F8FC]/45 px-4 py-3">
              <Search className="h-4.5 w-4.5 text-[#FF641C] shrink-0" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setOpenIndex(0);
                }}
                placeholder="Filter questions (e.g., Bangalore, warehousing, quote, tracking)..."
                aria-label="Filter frequently asked questions"
                className="w-full bg-transparent text-sm text-[#172B3A] placeholder:text-[#687783]/70 focus:outline-none"
              />
            </div>
          </Reveal>

          {filteredFaqs.length === 0 ? (
            <div className="rounded-2xl border border-[#B0D8EB]/50 bg-[#F2F8FC]/40 p-8 text-center text-sm text-[#687783]">
              No matching questions found for &ldquo;{query}&rdquo;. Try clearing your filter or reach out to our team below.
            </div>
          ) : (
            <div className="divide-y divide-[#B0D8EB]/40 border-y border-[#B0D8EB]/40">
              {filteredFaqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={item.question}
                    className={`transition-colors duration-200 ${
                      isOpen ? 'bg-[#F2F8FC]/45' : 'bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-4 py-5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641C]"
                    >
                      <span className="text-base font-semibold text-[#172B3A] sm:text-lg">
                        {item.question}
                      </span>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                          isOpen
                            ? 'bg-[#FF641C] border-[#FF641C] text-white'
                            : 'bg-white border-[#B0D8EB]/70 text-[#172B3A]'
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
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-6 pt-0">
                            <p className="text-sm sm:text-base leading-relaxed text-[#687783]">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}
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
