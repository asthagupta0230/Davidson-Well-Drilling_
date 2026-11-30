import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { companyInfo } from "../../data/navigation.js";
import { useGsapContext } from "../../animations/pageAnimations.js";

const NOTES = [
  {
    number: "i",
    title: "One crew",
    note: "Estimate through completion, handled by the same team.",
  },
  {
    number: "ii",
    title: "Two states",
    note: "Northeast Georgia and Upstate South Carolina.",
  },
  {
    number: "iii",
    title: "Seven lines",
    note: "Wells, pumps, fracture work and ground loops.",
  },
];

export default function CompanyStory() {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(scope.querySelectorAll(".story-item"), {
      opacity: 0,
      y: 20,
      duration: 0.7,
      stagger: 0.07,
      ease: "power3.out",
      scrollTrigger: { trigger: scope, start: "top 82%", once: true },
    });
  });

  return (
    <section ref={sectionRef} className="border-b border-[#102A40]/10 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <div className="story-item flex items-center justify-between gap-4 border-b border-[#102A40]/12 pb-4">
          <span className="inline-flex items-center gap-3 font-mono text-[9px] font-bold tracking-[0.2em] text-[#008FCB] uppercase">
            <span className="h-px w-7 bg-[#03AFF7]" />
            01 — The record
          </span>
          <span className="hidden font-mono text-[9px] font-bold tracking-[0.16em] text-[#142B3D]/40 uppercase sm:block">
            Field notes
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 pt-8 sm:pt-10 lg:grid-cols-12 lg:gap-12">
          {/* Serif pull statement */}
          <div className="lg:col-span-4">
            <p className="story-item font-display text-[clamp(1.7rem,2.6vw,2.35rem)] leading-[1.12] tracking-[-0.02em] text-[#008FCB] italic">
              Same ground.
              <br />
              Same standards.
            </p>
            <p className="story-item mt-4 max-w-[240px] text-[11px] leading-[1.7] text-[#142B3D]/55">
              The work hasn&apos;t changed as much as the ground has been read.
            </p>
          </div>

          {/* Narrative */}
          <div className="lg:col-span-8">
            <h2 className="story-item font-heading text-[clamp(26px,3.6vw,44px)] leading-[1.02] font-extrabold tracking-[-0.05em] text-[#102A40] [text-wrap:balance]">
              A local crew, working local{" "}
              <span className="font-display font-semibold tracking-[-0.04em] text-[#008FCB] italic">
                ground.
              </span>
            </h2>

            <p className="story-item mt-4 max-w-[560px] text-[13.5px] leading-[1.8] text-[#142B3D]/75">
              Since {companyInfo.established}, Davidson Well Drilling has worked
              the same two-state region — drilling water wells, setting pumps,
              hydrofracturing bedrock, and installing geothermal ground loops.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden border border-[#102A40]/12 bg-[#102A40]/10 sm:grid-cols-3">
              {NOTES.map((item) => (
                <div
                  key={item.title}
                  className="story-item group bg-white px-4 py-4 transition-colors duration-300 hover:bg-[#F2F8FC]"
                >
                  <span className="font-display text-sm leading-none font-semibold text-[#03AFF7] lowercase italic">
                    {item.number}
                  </span>
                  <h3 className="mt-2.5 font-heading text-[12.5px] font-extrabold tracking-[0.01em] text-[#102A40]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-[1.6] text-[#142B3D]/65">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>

            <div className="story-item mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-[15px] tracking-[-0.01em] text-[#102A40]/80 italic">
                {companyInfo.name} — established {companyInfo.established}.
              </p>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 border-b border-[#03AFF7] pb-1 text-[9.5px] font-extrabold tracking-[0.18em] text-[#008FCB] uppercase transition-colors hover:border-[#102A40] hover:text-[#102A40]"
              >
                What we do
                <ArrowUpRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
