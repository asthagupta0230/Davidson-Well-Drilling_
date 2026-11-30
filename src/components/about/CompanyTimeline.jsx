import { useEffect, useRef, useState } from "react";

const milestones = [
  {
    year: "1973",
    label: "Established",
    title: "Davidson Well Drilling, Inc. founded",
    detail: "Fresh water well drilling and groundwater service.",
    tone: "light",
  },
  {
    year: "50+ YRS",
    label: "Regional continuity",
    title: "Northeast Georgia & Upstate South Carolina",
    detail: "Regional bedrock and groundwater experience.",
    tone: "blue",
  },
  {
    year: "TODAY",
    label: "Full-scope capabilities",
    title: "Water wells, pumps, hydrofracturing & geothermal loops",
    detail: "Water wells, pumps, hydrofracturing, and geothermal loops.",
    tone: "dark",
  },
];

const tones = {
  light:
    "border-[#102A40]/12 bg-white text-[#102A40] hover:border-[#03AFF7]/50 shadow-[0_14px_32px_rgba(16,42,64,.06)]",
  blue: "border-transparent bg-[#008FCB] text-white hover:bg-[#0079AC]",
  dark: "border-transparent bg-[#102A40] text-white hover:bg-[#142B3D]",
};

export default function CompanyTimeline() {
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setRevealed(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(node);

    // Safety net: content is never left hidden if the observer cannot fire.
    const fallback = window.setTimeout(() => setRevealed(true), 3000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F2F8FC] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#102A40]/12 pb-5">
          <div>
            <span className="inline-flex items-center gap-3 text-[9px] font-extrabold tracking-[0.2em] text-[#008FCB] uppercase sm:text-[10px]">
              <span className="h-px w-6 bg-[#03AFF7]" />
              Heritage &amp; continuity
            </span>
            <h2 className="mt-3 font-heading text-[clamp(28px,3.8vw,46px)] leading-[1] font-extrabold tracking-[-0.05em] text-[#102A40]">
              Five decades in the field.
            </h2>
          </div>
          <span className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#142B3D]/45 uppercase">
            1973 — Today
          </span>
        </div>

        {/* Stepped ledger: each record sits a step lower */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-9 sm:grid-cols-3 sm:gap-4">
          {milestones.map((item, index) => (
            <article
              key={item.year}
              style={{ transitionDelay: `${index * 110}ms` }}
              className={`ledger-item group relative flex flex-col justify-between rounded-[8px] border p-4 transition-all duration-700 ease-out hover:-translate-y-1 sm:p-5 ${
                tones[item.tone]
              } ${index === 1 ? "sm:mt-7" : ""} ${index === 2 ? "sm:mt-14" : ""} ${
                revealed
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[9px] font-extrabold tracking-[0.18em] uppercase ${
                    item.tone === "light" ? "text-[#008FCB]" : "text-[#8CE0FF]"
                  }`}
                >
                  {item.label}
                </span>
                <span
                  className={`font-mono text-[9px] font-bold tabular-nums ${
                    item.tone === "light" ? "text-[#142B3D]/35" : "text-white/50"
                  }`}
                >
                  0{index + 1}
                </span>
              </div>

              <p
                className={`mt-5 font-display text-[clamp(30px,3.4vw,42px)] leading-[0.95] font-bold tracking-[-0.05em] ${
                  item.tone === "light" ? "text-[#008FCB]" : "text-white"
                }`}
              >
                {item.year}
              </p>

              <h3
                className={`mt-2 max-w-[260px] font-heading text-[13px] leading-snug font-extrabold sm:text-sm ${
                  item.tone === "light" ? "text-[#102A40]" : "text-white"
                }`}
              >
                {item.title}
              </h3>
              <p
                className={`mt-2 text-[11px] leading-[1.65] sm:text-xs ${
                  item.tone === "light" ? "text-[#142B3D]/70" : "text-white/70"
                }`}
              >
                {item.detail}
              </p>

              <span
                aria-hidden="true"
                className={`mt-5 block h-px w-full ${
                  item.tone === "light" ? "bg-[#03AFF7]/25" : "bg-white/25"
                }`}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
