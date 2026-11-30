import { Phone } from "lucide-react";
import { companyInfo } from "../../data/navigation.js";

export default function FAQCategories({ categories, activeId, onSelect }) {
  return (
    <aside aria-label="FAQ categories" className="lg:sticky lg:top-28">
      <div className="flex items-baseline justify-between border-b border-[#102A40]/12 pb-3">
        <span className="text-[9px] font-extrabold tracking-[0.2em] text-[#008FCB] uppercase">
          Browse by topic
        </span>
        <span className="font-mono text-[9px] font-bold text-[#142B3D]/40 tabular-nums">
          {String(categories.length).padStart(2, "0")} topics
        </span>
      </div>

      <nav
        aria-label="FAQ topics"
        className="scrollbar-hidden mt-2 flex gap-2 overflow-x-auto pb-2 lg:mt-1 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0"
      >
        {categories.map((cat, index) => {
          const isActive = cat.id === activeId;
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelect(cat.id)}
              className={`group inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-3.5 text-[11px] font-extrabold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] lg:min-h-0 lg:w-full lg:justify-start lg:gap-3 lg:rounded-none lg:border-0 lg:border-b lg:border-[#102A40]/8 lg:px-0 lg:py-3 lg:text-left lg:text-[12.5px] lg:whitespace-normal ${
                isActive
                  ? "border-[#102A40] bg-[#102A40] text-white lg:bg-transparent lg:text-[#102A40]"
                  : "border-[#102A40]/12 bg-white text-[#102A40]/70 hover:border-[#03AFF7]/50 hover:text-[#008FCB] lg:bg-transparent"
              }`}
            >
              <span
                className={`font-mono text-[9px] font-bold tabular-nums lg:text-[10px] ${
                  isActive
                    ? "text-[#8CE0FF] lg:text-[#03AFF7]"
                    : "text-[#142B3D]/40 lg:text-[#142B3D]/35"
                }`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex-1">{cat.label}</span>
              <span
                aria-hidden="true"
                className={`hidden h-px w-4 origin-right transition-transform duration-300 lg:block ${
                  isActive
                    ? "scale-x-100 bg-[#03AFF7]"
                    : "scale-x-0 bg-[#03AFF7] group-hover:scale-x-100"
                }`}
              />
              <span
                className={`hidden font-mono text-[10px] font-bold tabular-nums lg:block ${
                  isActive ? "text-[#008FCB]" : "text-[#102A40]/35"
                }`}
              >
                {String(cat.items.length).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-6 hidden border border-[#102A40]/12 bg-[#F2F8FC] p-4 lg:block">
        <span className="text-[8px] font-extrabold tracking-[0.2em] text-[#008FCB] uppercase">
          Not listed?
        </span>
        <p className="mt-1.5 font-heading text-[13px] leading-snug font-extrabold text-[#102A40]">
          Call the office and ask a driller.
        </p>
        <a
          href={companyInfo.phoneHref}
          className="mt-3 inline-flex items-center gap-2 text-[12px] font-bold text-[#008FCB] tabular-nums transition-colors hover:text-[#102A40]"
        >
          <Phone size={13} aria-hidden="true" />
          {companyInfo.phoneDisplay}
        </a>
      </div>
    </aside>
  );
}
