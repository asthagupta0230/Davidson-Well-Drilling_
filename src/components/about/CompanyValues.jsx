import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Button from "../common/Button.jsx";
import { companyInfo } from "../../data/navigation.js";
import { useGsapContext } from "../../animations/pageAnimations.js";

const principles = [
  {
    number: "01",
    title: "Dependable water solutions",
    text: "Water systems and geothermal loops, planned for the property.",
  },
  {
    number: "02",
    title: "Technical expertise",
    text: "Drilling, hydrofracturing, pumps, and geothermal loops.",
  },
  {
    number: "03",
    title: "Direct accountability",
    text: "Straightforward answers from estimate through completion.",
  },
];

export default function CompanyValues() {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(scope.querySelectorAll(".value-item"), {
      opacity: 0,
      y: 24,
      duration: 0.7,
      stagger: 0.09,
      ease: "power3.out",
      scrollTrigger: { trigger: scope, start: "top 80%", once: true },
    });
  });

  return (
    <section ref={sectionRef} className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="value-item inline-flex items-center gap-3 text-[9px] font-extrabold tracking-[0.2em] text-[#008FCB] uppercase sm:text-[10px]">
              <span className="h-px w-6 bg-[#03AFF7]" />
              How we work
            </div>
            <h2 className="value-item mt-3 font-heading text-[clamp(30px,3.6vw,46px)] leading-[0.98] font-extrabold tracking-[-0.055em] text-[#102A40]">
              Built on craft.
              <br />
              <span className="font-display font-semibold text-[#008FCB] italic">
                Guided by trust.
              </span>
            </h2>
            <p className="value-item mt-3 max-w-[330px] text-sm leading-[1.8] text-[#142B3D]/75">
              Careful site work, clear answers, and regional experience since{" "}
              {companyInfo.established}.
            </p>
          </div>

          {/* Offset note cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-8">
            {principles.map((principle, index) => (
              <article
                key={principle.number}
                className={`value-item group relative flex flex-col justify-between gap-8 rounded-[6px] p-4 transition-all duration-300 hover:-translate-y-1 ${
                  index === 0
                    ? "border border-[#102A40]/12 bg-[#F2F8FC] hover:border-[#03AFF7]/50"
                    : index === 1
                      ? "bg-[#102A40] text-white sm:mt-6"
                      : "border-t-2 border-[#03AFF7] bg-[#F2F8FC] sm:mt-12"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`font-heading text-[11px] font-extrabold tracking-[0.16em] ${
                      index === 1 ? "text-[#8CE0FF]" : "text-[#008FCB]"
                    }`}
                  >
                    {principle.number}
                  </span>
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className={`transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      index === 1 ? "text-[#03AFF7]" : "text-[#008FCB]/50"
                    }`}
                  />
                </div>

                <div>
                  <h3
                    className={`font-heading text-base leading-snug font-extrabold ${
                      index === 1 ? "text-white" : "text-[#102A40]"
                    }`}
                  >
                    {principle.title}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-[1.7] ${
                      index === 1 ? "text-white/65" : "text-[#142B3D]/75"
                    }`}
                  >
                    {principle.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Slim closing bar */}
        <div className="value-item mt-12 flex flex-col gap-4 border-t border-[#102A40]/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-[9px] font-extrabold tracking-[0.2em] text-[#008FCB] uppercase">
              Start a conversation
            </span>
            <p className="mt-1.5 font-heading text-lg font-extrabold tracking-[-0.03em] text-[#102A40] sm:text-xl">
              Let&apos;s talk about your project.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={companyInfo.phoneHref}
              className="text-xs font-extrabold text-[#102A40] transition-colors hover:text-[#008FCB]"
            >
              <span className="tabular-nums">{companyInfo.phoneDisplay}</span>
            </a>
            <Button to="/request-estimate">Request an Estimate</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
