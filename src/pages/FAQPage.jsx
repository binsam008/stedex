import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus, Minus, Search, ArrowRight, ChevronsUpDown } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import { FAQ_CATEGORIES, FAQ_DATA } from '../data/siteConfig';

export default function FAQPage() {
  const [openIds, setOpenIds] = useState(() => new Set([FAQ_DATA[0]?.id]));
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const shouldReduceMotion = useReducedMotion();

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_DATA.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
      );
    });
  }, [query, activeCategory]);

  const groupedSections = useMemo(() => {
    return FAQ_CATEGORIES.map((cat) => ({
      ...cat,
      items: filteredFaqs.filter((item) => item.category === cat.id),
    })).filter((group) => group.items.length > 0);
  }, [filteredFaqs]);

  const allExpanded =
    filteredFaqs.length > 0 &&
    filteredFaqs.every((item) => openIds.has(item.id));

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(filteredFaqs.map((item) => item.id)));
    }
  };

  return (
    <>
      <PageMeta
        title="Help Articles & FAQ | STEDEX Logistics LLP"
        description="Clear answers on STEDEX Air Freight, Sea Freight, Warehousing, quotes, and shipment updates."
      />

      <PageHero
        breadcrumb="FAQ"
        title="Clear Answers for"
        highlight="Seamless Supply Chains."
        description="Scannable guides on how STEDEX executes steady air freight, sea freight, warehousing, and shipping quotations."
      />

      <section className="bg-white dark:bg-[#0B1520] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
            {/* Left Sticky Topic Index & Scan Controls */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              {/* Search Filter */}
              <div className="flex items-center gap-3 rounded-xl border border-[#B0D8EB]/70 dark:border-[#B0D8EB]/25 bg-[#F2F8FC]/55 dark:bg-[#112030] px-4 py-3 focus-within:border-[#155EEF] dark:focus-within:border-[#60A5FA] focus-within:bg-white dark:focus-within:bg-[#15283D] transition-colors">
                <Search className="h-4 w-4 text-[#155EEF] dark:text-[#60A5FA] shrink-0" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search help articles..."
                  aria-label="Search help articles"
                  className="w-full bg-transparent text-base text-[#172B3A] dark:text-white placeholder:text-[#687783]/80 dark:placeholder:text-[#9BB2C7]/75 focus:outline-none"
                />
              </div>

              {/* Topic Navigation List */}
              <nav aria-label="Help article topics" className="rounded-2xl border border-[#B0D8EB]/50 dark:border-[#B0D8EB]/20 bg-[#F2F8FC]/35 dark:bg-[#112030] p-3 space-y-1">
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                    activeCategory === 'all'
                      ? 'bg-[#172B3A] dark:bg-[#155EEF] text-white'
                      : 'text-[#172B3A]/85 dark:text-[#E2EDF8] hover:bg-white dark:hover:bg-[#183049] hover:text-[#155EEF] dark:hover:text-[#60A5FA]'
                  }`}
                >
                  <span>All Topics</span>
                  <span className="text-xs font-medium tabular-nums opacity-75">
                    {FAQ_DATA.length}
                  </span>
                </button>

                {FAQ_CATEGORIES.map((cat) => {
                  const count = FAQ_DATA.filter((f) => f.category === cat.id).length;
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer text-left ${
                        isActive
                          ? 'bg-[#172B3A] dark:bg-[#155EEF] text-white font-semibold'
                          : 'text-[#4A5A67] dark:text-[#B8CAE0] hover:bg-white dark:hover:bg-[#183049] hover:text-[#155EEF] dark:hover:text-[#60A5FA]'
                      }`}
                    >
                      <span>{cat.title}</span>
                      <span className="text-xs tabular-nums opacity-75">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </nav>

              {/* Expand / Collapse All Control */}
              <div className="flex items-center justify-between border-t border-[#B0D8EB]/40 dark:border-[#B0D8EB]/20 pt-4 text-xs text-[#687783] dark:text-[#9BB2C7]">
                <span className="tabular-nums">
                  Showing {filteredFaqs.length} {filteredFaqs.length === 1 ? 'article' : 'articles'}
                </span>
                {filteredFaqs.length > 0 && (
                  <button
                    type="button"
                    onClick={toggleAll}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#155EEF] dark:text-[#60A5FA] hover:underline cursor-pointer"
                  >
                    <ChevronsUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{allExpanded ? 'Collapse all' : 'Expand all'}</span>
                  </button>
                )}
              </div>
            </aside>

            {/* Right Scannable Help Article Sections */}
            <div className="lg:col-span-8">
              {groupedSections.length === 0 ? (
                <div className="rounded-2xl border border-[#B0D8EB]/50 dark:border-[#B0D8EB]/20 bg-[#F2F8FC]/40 dark:bg-[#112030] p-8 text-center">
                  <p className="text-base font-semibold text-[#172B3A] dark:text-white">
                    No matching help articles for &ldquo;{query}&rdquo;.
                  </p>
                  <p className="mt-2 text-sm text-[#4A5A67] dark:text-[#B8CAE0]">
                    Clear your search or switch back to All Topics.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setActiveCategory('all');
                    }}
                    className="mt-4 inline-flex items-center rounded-full bg-[#155EEF] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0E46BA] cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="space-y-12">
                  {groupedSections.map((section) => (
                    <section key={section.id} aria-labelledby={`faq-sec-${section.id}`}>
                      {/* Clear Section Header (more space above than below) */}
                      <div className="mb-4 flex items-baseline justify-between border-b-2 border-[#172B3A]/12 dark:border-[#B0D8EB]/20 pb-3">
                        <h2
                          id={`faq-sec-${section.id}`}
                          className="text-xl sm:text-2xl font-bold tracking-[-0.015em] text-[#172B3A] dark:text-white"
                        >
                          {section.title}
                        </h2>
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#687783] dark:text-[#9BB2C7] tabular-nums">
                          {section.items.length} {section.items.length === 1 ? 'article' : 'articles'}
                        </span>
                      </div>

                      <div className="divide-y divide-[#B0D8EB]/45 dark:divide-[#B0D8EB]/15">
                        {section.items.map((item) => {
                          const isOpen = openIds.has(item.id);
                          return (
                            <article
                              key={item.id}
                              className={`transition-colors duration-200 ${
                                isOpen ? 'bg-[#F2F8FC]/55 dark:bg-[#112030]' : 'bg-white dark:bg-transparent'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => toggleItem(item.id)}
                                aria-expanded={isOpen}
                                aria-controls={`faq-panel-${item.id}`}
                                className="flex w-full items-start justify-between gap-4 px-3 py-5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155EEF] rounded-lg"
                              >
                                <span className="min-w-0 flex-1 space-y-1">
                                  <span className="block text-[17px] sm:text-lg font-semibold leading-[1.35] text-[#172B3A] dark:text-white">
                                    {item.question}
                                  </span>
                                  {!isOpen && (
                                    <span className="block text-sm leading-[1.5] text-[#687783] dark:text-[#9BB2C7]">
                                      {item.summary}
                                    </span>
                                  )}
                                </span>

                                <span
                                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                                    isOpen
                                      ? 'bg-[#155EEF] border-[#155EEF] text-white'
                                      : 'bg-white dark:bg-[#15283D] border-[#B0D8EB]/70 dark:border-[#B0D8EB]/25 text-[#172B3A] dark:text-[#E2EDF8]'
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
                                    id={`faq-panel-${item.id}`}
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
                                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                                    className="overflow-hidden"
                                  >
                                    <div className="px-3 pb-6 pt-0 space-y-3">
                                      <p className="max-w-[65ch] text-base leading-[1.7] text-[#4A5A67] dark:text-[#B8CAE0]">
                                        {item.answer}
                                      </p>

                                      {item.actionTo && (
                                        <Link
                                          to={item.actionTo}
                                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155EEF] dark:text-[#60A5FA] underline-offset-4 hover:underline"
                                        >
                                          <span>{item.actionLabel}</span>
                                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                        </Link>
                                      )}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </article>
                          );
                        })}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </div>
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
