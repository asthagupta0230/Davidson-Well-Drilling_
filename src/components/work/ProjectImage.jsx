import { ArrowUpRight, Maximize2 } from "lucide-react";

export default function ProjectImage({ item, onExpand }) {
  return (
    <article
      className={`work-gallery-card group relative w-[min(84vw,390px)] shrink-0 snap-center overflow-hidden rounded-[14px] bg-[#102A40] sm:w-[min(48vw,430px)] lg:w-[min(32vw,390px)]`}
    >
      <button
        type="button"
        onClick={() => onExpand(item)}
        aria-label={`View enlarged image for ${item.title}`}
        className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <img
            src={item.image}
            alt={item.alt}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102A40]/90 via-[#102A40]/25 to-transparent" />
        </div>

        <div className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-white/95 text-[#102A40] opacity-100 transition-all duration-300 sm:top-5 sm:right-5 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
          <Maximize2 size={16} />
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
          <span className="inline-block rounded-full bg-[#03AFF7] px-3 py-1.5 text-[9px] font-extrabold tracking-[0.13em] text-[#102A40] uppercase sm:text-[10px]">
            {item.category}
          </span>
          <h3 className="mt-3 max-w-[340px] font-heading text-xl font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-[26px]">
            {item.title}
          </h3>
          <p className="mt-2 flex items-center justify-between gap-3 text-[9px] font-bold tracking-[0.12em] text-[#8CE0FF] uppercase sm:text-[10px]">
            <span>{item.region}</span>
            <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
          </p>
        </div>
      </button>
    </article>
  );
}
