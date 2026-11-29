import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { companyInfo } from "../../../data/navigation.js";
import { homeMedia } from "../../../data/homeMedia.js";
import { useGsapContext } from "../../../animations/pageAnimations.js";

export default function WorkPreview() {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(".home-work-item", {
      opacity: 0,
      y: 20,
      duration: 0.65,
      stagger: 0.1,
      ease: "power3.out",
      immediateRender: false,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: scope,
        start: "top 85%",
        once: true,
      },
    });
  });

  return (
    <section
      ref={sectionRef}
      className="bg-[#102A40] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[640px]">
            <span className="text-xs font-bold tracking-[0.14em] text-[#03AFF7] uppercase">
              Our Work
            </span>
            <h2 className="mt-3 font-heading text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white [text-wrap:balance]">
              Field Operations Across Our Service Region.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-white/75 sm:text-base">
              A look at our core field capabilities across{" "}
              {companyInfo.serviceRegionSummary}—from wellhead and pump assembly
              to bedrock hydrofracturing and vertical geothermal loops.
            </p>
          </div>

          <Link
            to="/our-work"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-[6px] bg-[#03AFF7] px-5 py-3 text-xs font-extrabold tracking-[0.02em] text-white transition-colors duration-200 hover:bg-[#008FCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
          >
            <span>Explore Our Work</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Primary Field Visual */}
          <Link
            to="/our-work"
            className="home-work-item group relative overflow-hidden rounded-[12px] border border-white/15 bg-[#142B3D] lg:col-span-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
          >
            <img
              src={homeMedia.workPrimary.src}
              alt={homeMedia.workPrimary.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] lg:h-full lg:min-h-[430px] lg:aspect-auto"
            />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102A40]/95 via-[#102A40]/55 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
              <div>
                <p className="text-[11px] font-bold tracking-[0.14em] text-[#03AFF7] uppercase">
                  Water Well Drilling &amp; Pump Service
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-extrabold text-white sm:text-2xl">
                  Wellhead &amp; Downhole Pump Assembly
                </h3>
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#102A40] transition-colors group-hover:bg-[#03AFF7] group-hover:text-white">
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Supporting Stacked Pair */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <Link
              to="/our-work"
              className="home-work-item group relative overflow-hidden rounded-[12px] border border-white/15 bg-[#142B3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
            >
              <img
                src={homeMedia.workSecondaryOne.src}
                alt={homeMedia.workSecondaryOne.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102A40]/95 via-[#102A40]/55 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.14em] text-[#03AFF7] uppercase">
                    Hydrofracturing
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-bold text-white">
                    Bedrock Fracture Stimulation
                  </h3>
                </div>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </Link>

            <Link
              to="/our-work"
              className="home-work-item group relative overflow-hidden rounded-[12px] border border-white/15 bg-[#142B3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
            >
              <img
                src={homeMedia.workSecondaryTwo.src}
                alt={homeMedia.workSecondaryTwo.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102A40]/95 via-[#102A40]/55 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.14em] text-[#03AFF7] uppercase">
                    Geothermal Solutions
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-bold text-white">
                    Vertical Ground Loop Drilling
                  </h3>
                </div>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
