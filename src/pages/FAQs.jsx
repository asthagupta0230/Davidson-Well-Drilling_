import { useEffect, useState } from "react";
import { Phone, Search, X } from "lucide-react";
import Navbar from "../components/common/Navbar.jsx";
import Footer from "../components/common/Footer.jsx";
import FAQHero from "../components/faqs/FAQHero.jsx";
import FAQCategories from "../components/faqs/FAQCategories.jsx";
import FAQAccordion from "../components/faqs/FAQAccordion.jsx";
import Button from "../components/common/Button.jsx";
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

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#102A40]">
      <Navbar variant="solid" />
      <main>
        <FAQHero />

        <section className="py-10 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-4">
                <FAQCategories
                  categories={faqCategories}
                  activeId={activeCategoryId}
                  onSelect={setActiveCategoryId}
                />
              </div>

              <div className="lg:col-span-8">
                <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <span className="text-[9px] font-extrabold tracking-[0.18em] text-[#03AFF7] uppercase">
                      {String(visibleQuestions.length).padStart(2, "0")} questions
                    </span>
                    <h2 className="mt-1 font-heading text-2xl font-extrabold tracking-[-0.04em] text-[#102A40] sm:text-3xl">
                      {currentCategory.label}
                    </h2>
                  </div>
                  <label className="relative flex min-h-11 w-full items-center gap-2 rounded-full border border-[#102A40]/12 bg-[#F2F8FC] px-4 sm:max-w-[280px]">
                    <Search size={15} className="shrink-0 text-[#008FCB]" aria-hidden="true" />
                    <span className="sr-only">Search questions in this topic</span>
                    <input
                      type="search"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search questions"
                      className="min-w-0 flex-1 bg-transparent text-xs font-medium text-[#102A40] outline-none placeholder:text-[#102A40]/45"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        aria-label="Clear question search"
                        className="grid size-7 place-items-center rounded-full text-[#008FCB] hover:bg-white"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </label>
                </div>

                {visibleQuestions.length ? (
                  <FAQAccordion key={`${currentCategory.id}-${query}`} items={visibleQuestions} />
                ) : (
                  <div className="rounded-[14px] border border-dashed border-[#102A40]/20 bg-[#F2F8FC] px-5 py-10 text-center">
                    <p className="font-heading text-base font-extrabold text-[#102A40]">No matching questions.</p>
                    <button type="button" onClick={() => setQuery("")} className="mt-2 text-xs font-bold text-[#008FCB] underline underline-offset-4">
                      Clear search
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* FAQ Closing Section */}
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[14px] bg-[#102A40] p-5 text-white sm:mt-10 sm:flex-row sm:items-center sm:p-6">
              <div>
                <h2 className="font-heading text-2xl font-extrabold text-white">
                  Still Have Questions?
                </h2>
                <p className="mt-1 text-xs text-white/70 sm:text-sm">
                  Talk directly with Davidson at{" "}
                  <a
                    href={companyInfo.phoneHref}
                    className="font-bold text-[#8CE0FF] hover:underline"
                  >
                    {companyInfo.phoneDisplay}
                  </a>{" "}
                  or request an estimate online.
                </p>
              </div>

              <div className="flex w-full flex-col items-stretch gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
                <Button to="/request-estimate">Request an Estimate</Button>
                <a
                  href={companyInfo.phoneHref}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[6px] border border-[#102A40]/15 bg-white px-5 py-3 text-xs font-extrabold text-[#102A40] hover:border-[#03AFF7]"
                >
                  <Phone size={15} className="text-[#03AFF7]" />
                  {companyInfo.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
