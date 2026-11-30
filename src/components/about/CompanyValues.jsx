import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Button from "../common/Button.jsx";
import { companyInfo } from "../../data/navigation.js";
import { useGsapContext } from "../../animations/pageAnimations.js";

const PRINCIPLES = [
  {
    number: "01",
    title: "Dependable water solutions",
    text: "Water systems and ground loops planned for the property.",
  },
  {
    number: "02",
    title: "Technical expertise",
    text: "Drilling, hydrofracturing, pumps and geothermal loops.",
  },
  {
    number: "03",
    title: "Direct accountability",
    text: "Straight answers from estimate through completion.",
  },
];

export default function CompanyValues() {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(scope.querySelectorAll(".value-item"), {
      opacity: 0,
      y: 22,
      duration: 0.7,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: { trigger: scope, start: "top 80%", once: true },
    });
  });

  return (
    <section ref={sectionRef} className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="value-item inline-flex items-center gap-3 font-mono text-[9px] font-bold tracking-[0.2em] text-[#008FCB] uppercase">
              <span className="h-px w-7 bg-[#03AFF7]" />
              03 — How we work
            </div>
            <h2 className="value-item mt-4 font-heading text-[clamp(28px,3.4vw,44px)] leading-[0.98] font-extrabold tracking-[-0.055em] text-[#102A40]">
              Built on craft.
              <br />
              <span className="font-display font-semibold tracking-[-0.04em] text-[#008FCB] italic">
                Guided by trust.
              </span>
            </h2>
            <p className="value-item mt-4 max-w-[280px] text-[13px] leading-[1.75] text-[#142B3D]/70">
              Careful site work and clear answers, since {companyInfo.established}.
            </p>
          </div>

          {/* Ledger rows */}
          <div className="lg:col-span-8">
            <div className="border-t border-[#102A40]/12">
              {PRINCIPLES.map((principle) => (
                <article
                  key={principle.number}
                  className="value-item group flex items-start gap-4 border-b border-[#102A40]/12 py-5 transition-colors duration-300 hover:bg-[#F2F8FC] sm:gap-6 sm:px-3"
                >
                  <span className="mt-0.5 w-6 shrink-0 font-mono text-[10px] font-bold text-[#03AFF7] tabular-nums">
                    {principle.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-[15px] leading-snug font-extrabold tracking-[-0.015em] text-[#102A40] sm:text-base">
                      {principle.title}
                    </h3>
                    <p className="mt-1.5 max-w-[420px] text-[12px] leading-[1.65] text-[#142B3D]/65">
                      {principle.text}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[#008FCB]/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#008FCB]"
                  />
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Closing bar */}
        <div className="value-item mt-12 flex flex-col gap-5 border-t border-[#102A40]/12 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-[8.5px] font-bold tracking-[0.2em] text-[#008FCB] uppercase">
              Start a conversation
            </span>
            <p className="mt-2 max-w-[420px] font-display text-[clamp(1.25rem,2.2vw,1.7rem)] leading-[1.2] tracking-[-0.02em] text-[#102A40]">
              Tell us about the property — we&apos;ll tell you what the ground needs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={companyInfo.phoneHref}
              className="text-xs font-extrabold text-[#102A40] tabular-nums transition-colors hover:text-[#008FCB]"
            >
              {companyInfo.phoneDisplay}
            </a>
            <Button to="/request-estimate">Request an Estimate</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
