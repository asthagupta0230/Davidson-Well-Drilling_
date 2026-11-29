import { useRef } from "react";
import { howWeWorkSteps } from "../../../data/services.js";
import { useGsapContext } from "../../../animations/pageAnimations.js";

const verifiedPillars = [
  {
    title: "Established 1973",
    detail: "Serving communities continuously for over five decades.",
  },
  {
    title: "Regional Geology",
    detail: "Practical familiarity with NE Georgia & Upstate SC bedrock.",
  },
  {
    title: "Complete Downhole Care",
    detail: "Water pumps, drop pipe, hydrofracturing, and loop sealing.",
  },
  {
    title: "Direct Communication",
    detail: "Straightforward answers from initial estimate through completion.",
  },
];

export default function Process() {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(".home-process-reveal", {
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

  return (
    <section
      ref={sectionRef}
      className="bg-white py-20 text-[#102A40] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Why Davidson */}
          <div className="lg:col-span-5">
            <span className="home-process-reveal text-xs font-bold tracking-[0.14em] text-[#008FCB] uppercase">
              Why Davidson &amp; Process
            </span>
            <h2 className="home-process-reveal mt-3 font-heading text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#102A40] [text-wrap:balance]">
              Clear Planning. Dependable Field Execution.
            </h2>
            <p className="home-process-reveal mt-4 text-[15px] leading-[1.75] text-[#142B3D]/80 sm:text-base">
              Every property has its own subsurface conditions. We keep the
              process clear from site evaluation through system completion.
            </p>

            <div className="home-process-reveal mt-8 grid grid-cols-1 gap-5 border-t border-[#102A40]/10 pt-7 sm:grid-cols-2">
              {verifiedPillars.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-heading text-sm font-extrabold text-[#102A40]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#142B3D]/75">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 3-Step Customer Process */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#102A40]/12 border-y border-[#102A40]/12">
              {howWeWorkSteps.map((step) => (
                <div
                  key={step.number}
                  className="home-process-reveal grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <div className="sm:col-span-2">
                    <span className="font-heading text-3xl font-extrabold tabular-nums text-[#03AFF7]">
                      {step.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-heading text-lg font-extrabold text-[#102A40]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.75] text-[#142B3D]/80">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
