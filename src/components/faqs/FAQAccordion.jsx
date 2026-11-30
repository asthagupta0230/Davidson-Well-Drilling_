import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <div className="border-t border-[#102A40]/12">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`border-b border-[#102A40]/12 transition-colors duration-300 ${
              isOpen ? "bg-[#F2F8FC]/70" : "hover:bg-[#F2F8FC]/45"
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${idx}`}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="group flex w-full items-start gap-3 px-2 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#03AFF7] sm:gap-4 sm:px-3 sm:py-5"
            >
              <span
                aria-hidden="true"
                className={`mt-1 font-mono text-[10px] font-bold tabular-nums transition-colors ${
                  isOpen ? "text-[#008FCB]" : "text-[#142B3D]/35"
                }`}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span
                className={`min-w-0 flex-1 font-heading text-[15px] leading-snug font-extrabold tracking-[-0.02em] transition-colors sm:text-[17px] ${
                  isOpen
                    ? "text-[#008FCB]"
                    : "text-[#102A40] group-hover:text-[#008FCB]"
                }`}
              >
                {item.question}
              </span>
              <span
                className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-[3px] border transition-all duration-300 ${
                  isOpen
                    ? "rotate-180 border-[#03AFF7] bg-[#03AFF7] text-white"
                    : "border-[#102A40]/15 bg-white text-[#008FCB] group-hover:border-[#03AFF7]/60"
                }`}
              >
                {isOpen ? <Minus size={15} /> : <Plus size={15} />}
              </span>
            </button>

            <div
              id={`faq-answer-${idx}`}
              className={`grid transition-all duration-400 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="pr-2 pb-5 pl-2 sm:pr-16 sm:pl-[3.1rem]">
                  <p className="border-l border-[#03AFF7]/40 pl-4 text-[14px] leading-[1.85] text-[#142B3D]/85">
                    {item.answer}
                  </p>
                  {item.isDraft && (
                    <span className="mt-3 inline-block border border-[#008FCB]/25 bg-white px-2.5 py-1 text-[9px] font-extrabold tracking-[0.12em] text-[#008FCB] uppercase">
                      Draft guidance for company review
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
