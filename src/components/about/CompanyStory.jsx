import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { companyInfo } from "../../data/navigation.js";
import { useGsapContext } from "../../animations/pageAnimations.js";

export default function CompanyStory() {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(scope.querySelectorAll(".story-item"), {
      opacity: 0,
      y: 20,
      duration: 0.65,
      stagger: 0.05,
      ease: "power3.out",
      scrollTrigger: { trigger: scope, start: "top 82%", once: true },
    });
  });

  return (
    <section
      ref={sectionRef}
      className="border-b border-[#102A40]/10 bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Narrow numbered rail */}
          <div className="lg:col-span-3">
            <div className="story-item flex items-start gap-3">
              <span className="font-heading text-[clamp(48px,5vw,64px)] leading-[0.8] font-extrabold tracking-[-0.07em] text-[#03AFF7]">
                01
              </span>
              <span className="pt-1 text-[9px] font-extrabold tracking-[0.22em] text-[#008FCB] uppercase [writing-mode:vertical-rl]">
                Identity
              </span>
            </div>

            <dl className="story-item mt-6 grid gap-4 border-t border-[#102A40]/10 pt-5">
              <div>
                <dt className="text-[9px] font-extrabold tracking-[0.16em] text-[#142B3D]/50 uppercase">
                  Founded
                </dt>
                <dd className="font-heading text-2xl font-extrabold tracking-[-0.05em] text-[#102A40]">
                  {companyInfo.established}
                </dd>
              </div>
              <div>
                <dt className="text-[9px] font-extrabold tracking-[0.16em] text-[#142B3D]/50 uppercase">
                  Services listed
                </dt>
                <dd className="font-heading text-2xl font-extrabold tracking-[-0.05em] text-[#102A40]">
                  07
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-9">
            <div className="story-item flex items-center gap-3 text-[9px] font-extrabold tracking-[0.2em] text-[#008FCB] uppercase">
              <span className="h-px w-6 bg-[#03AFF7]" />
              Company identity
            </div>

            <h2 className="story-item mt-3 max-w-[760px] font-heading text-[clamp(30px,4.2vw,52px)] leading-[0.98] font-extrabold tracking-[-0.055em] text-[#102A40] [text-wrap:balance]">
              Grounded in local know-how.
            </h2>

            <p className="story-item mt-4 max-w-[640px] text-sm leading-[1.8] text-[#142B3D]/80 sm:text-base">
              Since 1973, Davidson Well Drilling has handled water well, pump,
              hydrofracturing, and geothermal work across{" "}
              {companyInfo.serviceRegionSummary}. One crew, one region, one
              standard of field work.
            </p>

            {/* Compact discipline index */}
            <ul className="mt-7 border-t border-[#102A40]/12">
              {companyInfo.coreServicesList.map((service, index) => (
                <li key={service}>
                  <div className="story-item group flex items-center gap-3 border-b border-[#102A40]/12 py-2.5 transition-colors duration-200 hover:bg-[#F2F8FC] sm:gap-4 sm:px-2">
                    <span className="w-6 shrink-0 font-mono text-[10px] font-bold tabular-nums text-[#03AFF7]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 truncate font-heading text-[13px] font-extrabold tracking-[-0.01em] text-[#102A40] sm:text-[15px]">
                      {service}
                    </span>
                    <span className="hidden text-[8px] font-extrabold tracking-[0.16em] text-[#142B3D]/40 uppercase sm:block">
                      Capability
                    </span>
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className="shrink-0 text-[#008FCB]/50 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#008FCB]"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
