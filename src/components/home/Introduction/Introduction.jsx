import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Droplets } from "lucide-react";
import { companyInfo } from "../../../data/navigation.js";
import { homeMedia } from "../../../data/homeMedia.js";
import { useGsapContext } from "../../../animations/pageAnimations.js";

const STRATA_LAYERS = [
  {
    id: "surface",
    depth: "00 FT",
    meta: "1973 · Foundation",
    title: "Over Five Decades of Field Continuity",
    detail:
      "Established in 1973, serving residential and commercial property owners with steady local accountability.",
  },
  {
    id: "bedrock",
    depth: "180 FT",
    meta: "2 States · Regional Geology",
    title: "Northeast Georgia & Upstate South Carolina",
    detail:
      "Practical knowledge of Piedmont and Blue Ridge crystalline rock formations, overburden, and water tables.",
  },
  {
    id: "aquifer",
    depth: "360+ FT",
    meta: "Full Lifecycle · Downhole Craft",
    title: "Wells, Pumps, Hydrofracturing & Geothermal",
    detail:
      "End-to-end drilling, casing, submersible pump systems, fracture stimulation, and vertical ground loops.",
  },
];

export default function Introduction() {
  const sectionRef = useRef(null);
  const [activeLayerIndex, setActiveLayerIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(".home-intro-reveal", {
      opacity: 0,
      y: 18,
      duration: 0.65,
      stagger: 0.09,
      ease: "power3.out",
      immediateRender: false,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: scope,
        start: "top 85%",
        once: true,
      },
    });

    gsap.from(".home-intro-thumb", {
      opacity: 0,
      scale: 0.94,
      duration: 0.75,
      ease: "power3.out",
      immediateRender: false,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: scope,
        start: "top 82%",
        once: true,
      },
    });
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-white py-16 text-[#102A40] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Narrative + Compact Framed Field Photo */}
          <div className="lg:col-span-6">
            <span className="home-intro-reveal block text-xs font-bold tracking-[0.14em] text-[#008FCB] uppercase">
              About Davidson Well Drilling
            </span>

            <h2 className="home-intro-reveal mt-3 font-heading text-[clamp(1.85rem,3.6vw,2.9rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#102A40] [text-wrap:balance]">
              Five Decades of Practical Subsurface Experience.
            </h2>

            <p className="home-intro-reveal mt-5 max-w-[520px] text-[15px] leading-[1.75] text-[#142B3D]/80 sm:text-base">
              Founded in {companyInfo.established}, Davidson Well Drilling, Inc.
              delivers fresh water well drilling, submersible pump installation
              and service, bedrock hydrofracturing, and vertical geothermal
              ground loops across {companyInfo.serviceRegionSummary}.
            </p>

            {/* Compact, purposefully small framed field photo + heritage pair */}
            <div className="home-intro-thumb mt-8 flex flex-col gap-5 rounded-[12px] border border-[#102A40]/10 bg-[#F2F8FC] p-4 sm:flex-row sm:items-center sm:p-5">
              <div className="group relative h-[156px] w-full shrink-0 overflow-hidden rounded-[8px] bg-[#102A40] sm:h-[132px] sm:w-[192px]">
                {!imageError ? (
                  <img
                    src={homeMedia.introField.src}
                    alt={homeMedia.introField.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[linear-gradient(135deg,#102A40,#008FCB)] p-3 text-center text-white">
                    <Droplets size={22} className="text-[#03AFF7]" aria-hidden="true" />
                    <span className="text-[11px] font-bold">Wellhead Field Inspection</span>
                  </div>
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 text-xs text-[#142B3D]/70">
                  <span className="font-semibold text-[#008FCB]">Est. 1973</span>
                  <span aria-hidden="true">·</span>
                  <span>Field Operations</span>
                </div>
                <p className="mt-1.5 font-heading text-base font-extrabold leading-snug text-[#102A40]">
                  Built on Hands-On Regional Know-How
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#142B3D]/75">
                  Direct crew oversight from initial site placement through
                  wellhead and pump commissioning.
                </p>
              </div>
            </div>

            <div className="home-intro-reveal mt-8">
              <Link
                to="/about-us"
                className="inline-flex min-h-[44px] items-center gap-2 border-b-2 border-[#03AFF7] pb-1.5 text-sm font-bold text-[#008FCB] transition-colors hover:border-[#008FCB] hover:text-[#102A40] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7]"
              >
                <span>Learn More About Us</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Unique Interactive Subsurface Strata Ledger */}
          <div className="home-intro-reveal lg:col-span-6 lg:pt-2">
            <div className="rounded-[12px] border border-[#102A40]/10 bg-[#F2F8FC]/65 p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-[#102A40]/10 pb-4">
                <span className="text-xs font-bold tracking-[0.12em] text-[#008FCB] uppercase">
                  Subsurface Heritage Profile
                </span>
                <span className="font-mono text-xs font-semibold tabular-nums text-[#102A40]/65">
                  {STRATA_LAYERS[activeLayerIndex].depth}
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {STRATA_LAYERS.map((layer, index) => {
                  const isActive = activeLayerIndex === index;
                  return (
                    <div key={layer.id} className="flex items-stretch gap-3 sm:gap-4">
                      {/* Per-row Borehole Depth Node (always aligned at any viewport width) */}
                      <div
                        aria-hidden="true"
                        className="hidden w-5 shrink-0 flex-col items-center sm:flex"
                      >
                        <div
                          className={`w-px flex-1 ${
                            index === 0 ? "bg-transparent" : "bg-[#102A40]/15"
                          }`}
                        />
                        <span
                          className={`my-1 size-3 shrink-0 rounded-full border-2 border-white transition-transform duration-200 ${
                            isActive
                              ? "scale-125 bg-[#03AFF7] shadow-[0_0_0_4px_rgba(3,175,247,0.18)]"
                              : "bg-[#102A40]/25"
                          }`}
                        />
                        <div
                          className={`w-px flex-1 ${
                            index === STRATA_LAYERS.length - 1
                              ? "bg-transparent"
                              : "bg-[#102A40]/15"
                          }`}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveLayerIndex(index)}
                        onMouseEnter={() => setActiveLayerIndex(index)}
                        aria-pressed={isActive}
                        className={`flex-1 rounded-[10px] border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] sm:p-5 ${
                          isActive
                            ? "border-[#03AFF7] bg-white shadow-[0_12px_28px_-16px_rgba(16,42,64,0.2)]"
                            : "border-[#102A40]/10 bg-white/60 hover:border-[#03AFF7]/50 hover:bg-white"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#008FCB]">
                            {layer.meta}
                          </span>
                          <span className="font-mono font-semibold tabular-nums text-[#102A40]/50">
                            {layer.depth}
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-heading text-base font-extrabold text-[#102A40] sm:text-lg">
                          {layer.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-[1.65] text-[#142B3D]/75 sm:text-[13px]">
                          {layer.detail}
                        </p>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
