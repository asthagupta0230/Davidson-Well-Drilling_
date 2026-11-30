import { Maximize2 } from "lucide-react";

export default function ProjectImage({ item, index = 0, className = "", onExpand }) {
  return (
    <button
      type="button"
      onClick={() => onExpand(item)}
      aria-label={`View enlarged image for ${item.title}`}
      className={`work-gallery-card group relative block aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[#102A40] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] sm:aspect-auto ${className}`}
    >
      <img
        src={item.image}
        alt={item.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(16,42,64,.4)_0%,transparent_38%,rgba(16,42,64,.9)_100%)]"
      />

      <span className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
        <span className="rounded-full bg-white/95 px-2 py-1 font-mono text-[8px] font-bold tabular-nums text-[#102A40]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="hidden rounded-full bg-[#03AFF7] px-2 py-1 text-[8px] font-extrabold tracking-[0.1em] text-[#102A40] uppercase sm:inline-block">
          {item.category}
        </span>
      </span>

      <span className="absolute top-2.5 right-2.5 grid size-7 place-items-center rounded-full bg-white/90 text-[#102A40] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        <Maximize2 size={12} aria-hidden="true" />
      </span>

      <span className="absolute inset-x-0 bottom-0 block p-3">
        <span className="block font-heading text-[13px] leading-[1.15] font-extrabold tracking-[-0.02em] text-white sm:text-sm">
          {item.title}
        </span>
        <span className="mt-1 block text-[8px] font-bold tracking-[0.12em] text-[#8CE0FF] uppercase">
          {item.category}
        </span>
      </span>
    </button>
  );
}
