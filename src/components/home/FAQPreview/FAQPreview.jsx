import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { faqCategories } from "../../../data/faqs.js";
import { getPublishedHomeFaqs } from "../../../utils/homeSubsurface.js";

export default function FAQPreview() {
  const faqs = useMemo(() => getPublishedHomeFaqs(faqCategories, 4), []);
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null);

  if (faqs.length === 0) return null;

  return (
    <section
      className="border-b border-[#102A40]/10 bg-[#F2F8FC] py-14 text-[#102A40] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Heading & All FAQs Link */}
          <div className="home-faq-reveal lg:col-span-4">
            <span className="inline-flex items-center gap-3 text-[9px] font-extrabold tracking-[0.24em] text-[#008FCB] uppercase sm:text-[10px]">
              <span className="h-px w-7 bg-[#03AFF7]" />
              05 — Common questions
            </span>
            <h2 className="mt-4 font-heading text-[clamp(2rem,3.8vw,3.2rem)] leading-[0.98] font-extrabold tracking-[-0.05em] text-[#102A40] [text-wrap:balance]">
              Answers before you{" "}
              <span className="font-display font-semibold tracking-[-0.04em] text-[#008FCB] italic">
                break ground.
              </span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.75] text-[#142B3D]/80">
              Straightforward information on well drilling, hydrofracturing,
              vertical geothermal loops, and pump service.
            </p>

            <div className="mt-7">
              <Link
                to="/faqs"
                className="inline-flex items-center gap-2 border-b-2 border-[#03AFF7] pb-1.5 text-sm font-bold text-[#008FCB] transition-colors hover:border-[#008FCB] hover:text-[#102A40] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7]"
              >
                <span>View All FAQs</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Accessible Accordion */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#102A40]/12 rounded-[4px] border border-[#102A40]/10 bg-white px-4 sm:px-7">
              {faqs.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `home-faq-panel-${item.id}`;
                return (
                  <div key={item.id} className="home-faq-reveal">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
                    >
                      <div>
                        <span className="block text-[11px] font-bold tracking-[0.12em] text-[#008FCB] uppercase">
                          {item.categoryLabel}
                        </span>
                        <span className="mt-1 block font-heading text-base font-bold text-[#102A40] sm:text-lg">
                          {item.question}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`grid size-9 shrink-0 place-items-center rounded-full border transition-colors ${
                          isOpen
                            ? "border-[#03AFF7] bg-[#03AFF7] text-white"
                            : "border-[#102A40]/15 bg-[#F2F8FC] text-[#102A40]"
                        }`}
                      >
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        className="pb-6 pr-2 text-sm leading-[1.75] text-[#142B3D]/80 sm:pr-10"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
