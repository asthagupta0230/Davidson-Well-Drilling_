export default function FAQCategories({ categories, activeId, onSelect }) {
  return (
    <aside aria-label="FAQ categories" className="lg:sticky lg:top-28">
      <span className="hidden text-[10px] font-extrabold tracking-[0.18em] text-[#008FCB] uppercase lg:block">
        Browse by topic
      </span>
      <nav aria-label="FAQ topics" className="flex gap-2 overflow-x-auto pb-2 scrollbar-hidden lg:mt-4 lg:flex-col lg:gap-1.5 lg:overflow-visible">
        {categories.map((cat) => {
          const isActive = cat.id === activeId;
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelect(cat.id)}
              className={`inline-flex min-h-10 shrink-0 items-center justify-between gap-4 rounded-full px-4 text-left text-[11px] font-extrabold transition-colors sm:text-xs lg:min-h-11 lg:w-full lg:rounded-[8px] lg:px-4 ${
                isActive
                  ? "bg-[#102A40] text-white lg:border-l-2 lg:border-[#03AFF7] lg:bg-[#F2F8FC] lg:text-[#102A40]"
                  : "bg-[#F2F8FC] text-[#102A40] hover:bg-[#008FCB]/10 hover:text-[#008FCB]"
              }`}
            >
              {cat.label}
              <span className={`font-mono text-[10px] ${isActive ? "text-[#03AFF7]" : "text-[#102A40]/40"}`}>
                {String(cat.items.length).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
