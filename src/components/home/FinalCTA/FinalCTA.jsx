import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { companyInfo } from "../../../data/navigation.js";
import { useGsapContext } from "../../../animations/pageAnimations.js";

export default function FinalCTA() {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(".home-cta-reveal", {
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
      className="bg-white py-16 text-[#102A40] sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="overflow-hidden rounded-[16px] bg-[linear-gradient(125deg,#102A40_0%,#142B3D_55%,#008FCB_100%)] p-6 text-white sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="home-cta-reveal flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#03AFF7] uppercase">
                <MapPin size={15} aria-hidden="true" />
                <span>Serving {companyInfo.serviceRegionSummary}</span>
              </div>

              <h2 className="home-cta-reveal mt-4 font-heading text-[clamp(1.85rem,4vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white [text-wrap:balance]">
                Ready to Plan Your Well or Geothermal Project?
              </h2>

              <p className="home-cta-reveal mt-4 max-w-[540px] text-[15px] leading-[1.75] text-white/85 sm:text-base">
                Share your property location and project scope with Davidson
                Well Drilling, Inc. to schedule an estimate or discuss pump,
                hydrofracturing, or ground loop requirements.
              </p>
            </div>

            <div className="home-cta-reveal flex flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
              <Link
                to="/request-estimate"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-[6px] bg-[#03AFF7] px-6 py-3.5 text-sm font-extrabold text-white transition-colors duration-200 hover:bg-[#008FCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] sm:w-auto"
              >
                <span>Request an Estimate</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>

              <a
                href={companyInfo.phoneHref}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-[6px] border border-white/30 bg-[#142B3D]/80 px-5 py-3.5 text-sm font-bold text-white transition-colors duration-200 hover:border-[#03AFF7] hover:bg-[#142B3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] sm:w-auto"
              >
                <Phone size={16} className="text-[#03AFF7]" aria-hidden="true" />
                <span className="tabular-nums">{companyInfo.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
