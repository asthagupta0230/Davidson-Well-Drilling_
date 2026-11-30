import { useEffect, useRef, useState } from "react";

const MILESTONES = [
  {
    year: "1973",
    label: "Established",
    title: "Davidson Well Drilling, Inc.",
    note: "Fresh water well drilling and groundwater service.",
  },
  {
    year: "50+ YRS",
    label: "Continuity",
    title: "Northeast Georgia & Upstate SC",
    note: "Regional bedrock and groundwater experience.",
  },
  {
    year: "TODAY",
    label: "Full scope",
    title: "Wells · pumps · geothermal",
    note: "Drilling, pump service, hydrofracturing, ground loops.",
  },
];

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
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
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
    <section ref={sectionRef} className="relative overflow-hidden bg-[#F2F8FC] py-14 sm:py-18">
      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#102A40]/12 pb-5">
          <div>
            <span className="inline-flex items-center gap-3 font-mono text-[9px] font-bold tracking-[0.2em] text-[#008FCB] uppercase">
              <span className="h-px w-7 bg-[#03AFF7]" />
              02 — Continuity
            </span>
            <h2 className="mt-3 font-heading text-[clamp(26px,3.6vw,44px)] leading-[1] font-extrabold tracking-[-0.05em] text-[#102A40]">
              From {`1973`} to the{" "}
              <span className="font-display font-semibold tracking-[-0.04em] text-[#008FCB] italic">
                next job.
              </span>
            </h2>
          </div>
          <span className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#142B3D]/40 uppercase">
            Timeline · three stops
          </span>
        </div>

        {/* Horizontal spine */}
        <div className="relative mt-10 grid grid-cols-1 gap-8 sm:mt-12 sm:grid-cols-3 sm:gap-6">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[26px] right-0 left-0 hidden h-px bg-[linear-gradient(90deg,rgba(3,175,247,0.55),rgba(3,175,247,0.22)_70%,rgba(3,175,247,0))] sm:block"
          />

          {MILESTONES.map((item, index) => (
            <article
              key={item.year}
              style={{ transitionDelay: `${index * 120}ms` }}
              className={`relative transition-all duration-700 ease-out ${
                revealed ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[8.5px] font-bold tracking-[0.18em] text-[#008FCB] uppercase">
                  Stop 0{index + 1}
                </span>
                <span className="h-px flex-1 bg-[#102A40]/12 sm:hidden" />
              </div>

              <span className="mt-4 block size-2.5 rotate-45 bg-[#03AFF7] ring-4 ring-[#F2F8FC]" />

              <p className="mt-4 font-display text-[clamp(2rem,3.2vw,2.9rem)] leading-none font-semibold tracking-[-0.03em] text-[#102A40]">
                {item.year}
              </p>

              <span className="mt-3 block text-[8.5px] font-extrabold tracking-[0.2em] text-[#008FCB] uppercase">
                {item.label}
              </span>
              <h3 className="mt-1.5 max-w-[260px] font-heading text-[13.5px] leading-snug font-extrabold tracking-[-0.01em] text-[#102A40]">
                {item.title}
              </h3>
              <p className="mt-1.5 max-w-[250px] text-[11.5px] leading-[1.65] text-[#142B3D]/60">
                {item.note}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
