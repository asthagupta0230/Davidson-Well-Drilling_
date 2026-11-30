import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { faqCategories } from "../../../data/faqs.js";
import { getPublishedHomeFaqs } from "../../../utils/homeSubsurface.js";
import { useGsapContext } from "../../../animations/pageAnimations.js";

export default function FAQPreview() {
  const sectionRef = useRef(null);
  const faqs = useMemo(() => getPublishedHomeFaqs(faqCategories, 4), []);
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null);

  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(".home-faq-reveal", {
      opacity: 0,
      y: 18,
      duration: 0.65,
      stagger: 0.08,
      ease: "power3.out",
      immediateRender: false,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: scope,
        start: "top 86%",
        once: true,
      },
    });
  });

  if (faqs.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className="border-b border-[#102A40]/10 bg-[#F2F8FC] py-16 text-[#102A40] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading & All FAQs Link */}
          <div className="home-faq-reveal lg:col-span-4">
            <span className="text-xs font-bold tracking-[0.14em] text-[#008FCB] uppercase">
              Common Questions
            </span>
            <h2 className="mt-3 font-heading text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#102A40] [text-wrap:balance]">
              Answers Before You Break Ground.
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
            <div className="divide-y divide-[#102A40]/12 rounded-[12px] border border-[#102A40]/10 bg-white px-4 sm:px-8">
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
