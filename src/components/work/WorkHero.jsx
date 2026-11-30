import { useRef } from "react";
import { workGalleryItems } from "../../data/services.js";
import { useGsapContext } from "../../animations/pageAnimations.js";

export default function WorkHero() {
  const heroRef = useRef(null);

  useGsapContext(heroRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(scope.querySelectorAll(".work-line"), {
      yPercent: 115,
      duration: 1,
      stagger: 0.08,
      ease: "power4.out",
    });

    gsap.from(scope.querySelectorAll(".work-fade"), {
      opacity: 0,
      y: 16,
      duration: 0.7,
      stagger: 0.07,
      ease: "power3.out",
      delay: 0.35,
    });
  });

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#102A40] pt-[88px] pb-8 text-white sm:pt-[92px] sm:pb-10 lg:pt-[108px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(3,175,247,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(3,175,247,0.12)_1px,transparent_1px)] [background-size:64px_64px]"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="work-fade flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4 text-[9px] font-extrabold tracking-[0.22em] text-white/65 uppercase sm:text-[10px]">
          <span className="inline-flex items-center gap-3">
            <span className="h-px w-7 bg-[#03AFF7]" />
            Our work · Field archive
          </span>
          <span className="tabular-nums">Est. 1973 / NE Georgia &amp; Upstate SC</span>
        </div>

        <div className="grid grid-cols-1 items-end gap-7 pt-7 sm:pt-9 lg:grid-cols-12 lg:gap-8">
          <h1 className="lg:col-span-7">
            <span className="sr-only">The work speaks from below.</span>
            {["The work", "speaks from"].map((line) => (
              <span key={line} className="block overflow-hidden">
                <span
                  aria-hidden="true"
                  className="work-line block font-heading text-[clamp(40px,6.6vw,84px)] leading-[0.88] font-extrabold tracking-[-0.065em] text-white"
                >
                  {line}
                </span>
              </span>
            ))}
            <span className="block overflow-hidden pb-1">
              <span
                aria-hidden="true"
                className="work-line block font-display text-[clamp(48px,7.6vw,98px)] leading-[0.85] font-semibold tracking-[-0.05em] text-[#03AFF7] italic"
              >
                below.
              </span>
            </span>
          </h1>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="work-fade max-w-[380px] text-sm leading-[1.8] text-white/75 sm:text-base">
              Field operations across Northeast Georgia and Upstate South
              Carolina — drilling, pump work, hydrofracturing, and geothermal
              loops.
            </p>

            <div className="work-fade mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-[4px] border border-white/15 bg-white/15">
              {[
                { value: String(workGalleryItems.length).padStart(2, "0"), label: "Records" },
                { value: "1973", label: "Since" },
                { value: "02", label: "States" },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#102A40]/80 px-3 py-2.5">
                  <span className="block font-heading text-base font-extrabold tracking-[-0.03em] tabular-nums text-white sm:text-lg">
                    {stat.value}
                  </span>
                  <span className="mt-0.5 block text-[8px] font-extrabold tracking-[0.18em] text-white/45 uppercase">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
