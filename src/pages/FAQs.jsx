import { useEffect, useState } from "react";
import { Phone, Search, X } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/common/Navbar.jsx";
import Footer from "../components/common/Footer.jsx";
import FAQHero from "../components/faqs/FAQHero.jsx";
import FAQCategories from "../components/faqs/FAQCategories.jsx";
import FAQAccordion from "../components/faqs/FAQAccordion.jsx";
import { faqCategories } from "../data/faqs.js";
import { companyInfo } from "../data/navigation.js";

export default function FAQs() {
  const [activeCategoryId, setActiveCategoryId] = useState(faqCategories[0].id);
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.title =
      "FAQs | Davidson Well Drilling, Inc. — Water Well & Geothermal Questions";
  }, []);

  const currentCategory =
    faqCategories.find((c) => c.id === activeCategoryId) || faqCategories[0];
  const visibleQuestions = currentCategory.items.filter((item) =>
    `${item.question} ${item.answer}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const currentIndex = faqCategories.findIndex((c) => c.id === currentCategory.id);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#102A40]">
      <Navbar variant="overlay" />
      <main>
        <FAQHero />

        <section className="relative py-10 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-3">
                <FAQCategories
                  categories={faqCategories}
                  activeId={activeCategoryId}
                  onSelect={setActiveCategoryId}
                />
              </div>

              <div className="lg:col-span-9">
                <div className="flex flex-col gap-5 border-b border-[#102A40]/12 pb-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
                  <div className="min-w-0">
                    <span className="font-mono text-[9px] font-bold tracking-[0.18em] text-[#008FCB] uppercase">
                      Topic {String(currentIndex + 1).padStart(2, "0")} /{" "}
                      {String(faqCategories.length).padStart(2, "0")} ·{" "}
                      {String(visibleQuestions.length).padStart(2, "0")} questions
                    </span>
                    <h2 className="mt-1.5 font-heading text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.05] font-extrabold tracking-[-0.045em] text-[#102A40]">
                      {currentCategory.label}
                    </h2>
                  </div>

                  <label className="relative flex min-h-11 w-full items-center gap-2.5 rounded-[4px] border border-[#102A40]/15 bg-white px-3.5 transition-colors focus-within:border-[#03AFF7] lg:max-w-[300px]">
                    <Search size={15} className="shrink-0 text-[#008FCB]" aria-hidden="true" />
                    <span className="sr-only">Search questions in this topic</span>
                    <input
                      type="search"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search this topic"
                      className="min-w-0 flex-1 bg-transparent py-2 text-xs font-medium text-[#102A40] outline-none placeholder:text-[#102A40]/40"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        aria-label="Clear question search"
                        className="grid size-6 place-items-center rounded-full text-[#008FCB] transition-colors hover:bg-[#F2F8FC]"
                      >
                        <X size={13} />
                      </button>
                    )}
                  </label>
                </div>

                <div className="mt-5">
                  {visibleQuestions.length ? (
                    <FAQAccordion key={`${currentCategory.id}-${query}`} items={visibleQuestions} />
                  ) : (
                    <div className="border border-dashed border-[#102A40]/20 bg-[#F2F8FC] px-5 py-12 text-center">
                      <p className="font-heading text-base font-extrabold text-[#102A40]">
                        No matching questions in this topic.
                      </p>
                      <p className="mt-1.5 text-xs text-[#142B3D]/60">
                        Try another topic, or call the office and ask directly.
                      </p>
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        className="mt-4 inline-flex min-h-9 items-center justify-center rounded-[3px] bg-[#102A40] px-4 text-[10px] font-extrabold tracking-[0.14em] text-white uppercase"
                      >
                        Clear search
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Closing panel */}
            <div className="relative mt-12 overflow-hidden border border-[#102A40]/12 bg-[#0A2233] text-white sm:mt-16">
              <div className="home-blueprint-grid pointer-events-none absolute inset-0 opacity-[0.08]" aria-hidden="true" />
              <div className="relative grid grid-cols-1 lg:grid-cols-[1.35fr_1fr]">
                <div className="p-6 sm:p-8 lg:p-10">
                  <span className="inline-flex items-center gap-2.5 text-[9px] font-extrabold tracking-[0.22em] text-[#8CE0FF] uppercase">
                    <span className="h-px w-6 bg-[#03AFF7]" />
                    Still unanswered
                  </span>
                  <h2 className="mt-3 max-w-[420px] font-heading text-[clamp(1.75rem,3.4vw,2.4rem)] leading-[1.02] font-extrabold tracking-[-0.05em] text-white">
                    Ask a driller,{" "}
                    <span className="font-display font-semibold text-[#8CE0FF] italic">
                      not a form.
                    </span>
                  </h2>
                  <p className="mt-3 max-w-[440px] text-[13px] leading-[1.8] text-white/60">
                    Describe the property, the well, or the ground loop and
                    we&apos;ll tell you what the work actually involves.
                  </p>

                  <div className="mt-6 flex flex-col gap-2.5 min-[420px]:flex-row">
                    <Link
                      to="/request-estimate"
                      className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] bg-[#03AFF7] px-5 py-3 text-xs font-extrabold text-[#102A40] transition-colors hover:bg-white"
                    >
                      Request an Estimate
                    </Link>
                    <a
                      href={companyInfo.phoneHref}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] border border-white/25 px-5 py-3 text-xs font-extrabold text-white/90 transition-colors hover:border-[#03AFF7] hover:text-white"
                    >
                      <Phone size={14} className="text-[#03AFF7]" aria-hidden="true" />
                      <span className="tabular-nums">{companyInfo.phoneDisplay}</span>
                    </a>
                  </div>
                </div>

                <div className="border-t border-white/10 bg-[#102A40]/60 p-6 sm:p-8 lg:border-t-0 lg:border-l lg:p-10">
                  <div className="space-y-0">
                    {[
                      {
                        label: "Service region",
                        value: "NE Georgia · Upstate SC",
                      },
                      { label: "In business since", value: "1973" },
                      {
                        label: "Core disciplines",
                        value: "Wells · Pumps · Geothermal",
                      },
                    ].map((row, index) => (
                      <div
                        key={row.label}
                        className={`flex items-baseline justify-between gap-4 py-4 ${
                          index < 2 ? "border-b border-white/10" : ""
                        }`}
                      >
                        <span className="text-[8.5px] font-extrabold tracking-[0.18em] text-white/40 uppercase">
                          {row.label}
                        </span>
                        <span className="text-right font-heading text-[13px] font-extrabold text-white">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
