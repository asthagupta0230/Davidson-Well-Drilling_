import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { companyInfo } from "../../../data/navigation.js";
import { homeMedia } from "../../../data/homeMedia.js";

const STRATA = [
  {
    id: "surface",
    depth: "00 FT",
    meta: "1973 · Foundation",
    title: "Five decades of field continuity",
    detail:
      "Established in 1973 and independently operated since — the same regional accountability from the first well to today.",
  },
  {
    id: "bedrock",
    depth: "180 FT",
    meta: "Regional geology",
    title: "Northeast Georgia & Upstate South Carolina",
    detail:
      "Working knowledge of Piedmont and Blue Ridge crystalline rock, overburden, and local water-bearing zones.",
  },
  {
    id: "aquifer",
    depth: "360+ FT",
    meta: "Full lifecycle",
    title: "Wells, pumps, fracture work & geothermal loops",
    detail:
      "Drilling, casing, submersible pump systems, hydrofracturing, and vertical closed-loop installation under one crew standard.",
  },
];

const STORY_BEATS = [
  {
    marker: "1973",
    title: "A water well company is founded",
    note: "Davidson Well Drilling, Inc. begins as a fresh water well drilling contractor serving Northeast Georgia property owners.",
  },
  {
    marker: "Since",
    title: "The scope grows, the standard holds",
    note: "Pumps, hydrofracturing, and geothermal ground loop work join the schedule — run by the same regional crew.",
  },
  {
    marker: "Today",
    title: "Same ground, same accountability",
    note: "Independently operated, still drilling across Northeast Georgia and Upstate South Carolina.",
  },
];

export default function Introduction() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="heritage"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F2F8FC] py-14 text-[#102A40] sm:py-20 lg:py-24"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 right-0 select-none font-heading text-[26vw] leading-none font-extrabold tracking-[-0.09em] text-[#102A40]/[0.04]"
      >
        1973
      </span>
      <div className="home-fine-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#102A40]/12 pb-5">
          <span className="inline-flex items-center gap-3 text-[9px] font-extrabold tracking-[0.24em] text-[#008FCB] uppercase sm:text-[10px]">
            <span className="h-px w-7 bg-[#03AFF7]" />
            01 — Heritage &amp; continuity
          </span>
          <span className="font-mono text-[9px] font-bold tracking-[0.18em] text-[#142B3D]/40 uppercase tabular-nums">
            1973 — Today
          </span>
        </header>

        <div className="mt-8 grid grid-cols-1 gap-9 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h2 className="max-w-[520px] font-heading text-[clamp(2.3rem,4.6vw,4.1rem)] leading-[0.94] font-extrabold tracking-[-0.06em] text-[#102A40] [text-wrap:balance]">
              Fifty years
              <br />
              in the{" "}
              <span className="font-display font-semibold tracking-[-0.045em] text-[#008FCB] italic">
                ground.
              </span>
            </h2>

            <p className="mt-5 max-w-[480px] text-sm leading-[1.8] text-[#142B3D]/75 sm:text-[15px]">
              Founded in {companyInfo.established}, Davidson Well Drilling, Inc.
              has grown from fresh water well drilling into a full-scope
              subsurface contractor — pumps, hydrofracturing, and geothermal
              ground loops across {companyInfo.serviceRegionSummary}.
            </p>

            {/* Story plate: small cutout image + annotated beats */}
            <div className="relative mt-8 border border-[#102A40]/12 bg-white/70 p-5 backdrop-blur-sm sm:p-6">
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-px w-16 bg-[#03AFF7]"
              />

              <div className="flex flex-col gap-6 sm:grid sm:grid-cols-[150px_1fr] sm:items-start sm:gap-6">
                <figure className="relative mx-auto w-[132px] shrink-0 sm:mx-0 sm:w-[150px]">
                  <div className="relative grid size-[132px] place-items-center sm:size-[150px]">
                    <span
                      aria-hidden="true"
                      className="heritage-ring absolute inset-0 rounded-full border border-dashed border-[#03AFF7]/35"
                    />
                    <div className="relative size-[112px] overflow-hidden rounded-full bg-[#F2F8FC] sm:size-[128px]">
                      <img
                        src={homeMedia.introField.src}
                        alt={homeMedia.introField.alt}
                        loading="lazy"
                        decoding="async"
                        className="heritage-cutout h-full w-full scale-[1.12] object-cover object-center"
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-1 grid size-7 place-items-center rounded-full border border-[#03AFF7]/40 bg-white text-[#008FCB]"
                    >
                      <span className="size-1.5 rounded-full bg-[#03AFF7]" />
                    </span>
                  </div>
                  <figcaption className="mt-3 text-center text-[8px] font-extrabold tracking-[0.2em] text-[#142B3D]/45 uppercase sm:text-left">
                    Field note 01
                    <span className="mt-1 block font-mono text-[8px] tracking-[0.14em] normal-case">
                      Wellhead &amp; pump
                    </span>
                  </figcaption>
                </figure>

                <div className="min-w-0">
                  <p className="font-display text-lg leading-[1.35] text-[#102A40] italic sm:text-xl">
                    The story is written in bedrock — one well, one crew, one
                    standard at a time.
                  </p>

                  <ol className="mt-4 space-y-0">
                    {STORY_BEATS.map((beat, index) => (
                      <li
                        key={beat.marker}
                        className="group relative flex gap-3.5 pb-4 last:pb-0"
                      >
                        <span className="relative flex w-10 shrink-0 flex-col items-center">
                          <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#03AFF7] ring-4 ring-[#03AFF7]/10" />
                          {index < STORY_BEATS.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="mt-1 w-px flex-1 bg-[#102A40]/12"
                            />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#008FCB] uppercase">
                            {beat.marker}
                          </span>
                          <span className="mt-0.5 block font-heading text-[13px] leading-snug font-extrabold text-[#102A40]">
                            {beat.title}
                          </span>
                          <span className="mt-1 block text-[11.5px] leading-[1.65] text-[#142B3D]/65">
                            {beat.note}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            <Link
              to="/about-us"
              className="group mt-6 inline-flex items-center gap-2.5 border-b border-[#03AFF7] pb-1.5 text-[11px] font-extrabold tracking-[0.16em] text-[#008FCB] uppercase transition-colors hover:border-[#102A40] hover:text-[#102A40]"
            >
              Read the company story
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <div className="lg:col-span-6 lg:pt-1">
            <div className="border border-[#102A40]/12 bg-white">
              <div className="flex items-center justify-between gap-3 border-b border-[#102A40]/10 px-4 py-3.5 sm:px-5">
                <span className="text-[9px] font-extrabold tracking-[0.2em] text-[#008FCB] uppercase">
                  Subsurface heritage profile
                </span>
                <span className="font-mono text-[9px] font-bold tracking-[0.12em] text-[#142B3D]/45 tabular-nums">
                  00 — 360+ FT
                </span>
              </div>

              <div>
                {STRATA.map((layer, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <div
                      key={layer.id}
                      className="border-b border-[#102A40]/10 last:border-b-0"
                    >
                      <button
                        type="button"
                        aria-expanded={isActive}
                        aria-controls={`strata-panel-${layer.id}`}
                        onClick={() => setActiveIndex(index)}
                        onMouseEnter={() => setActiveIndex(index)}
                        className={`flex w-full items-start gap-3 px-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#03AFF7] sm:gap-4 sm:px-5 ${
                          isActive ? "bg-[#F2F8FC]" : "hover:bg-[#F2F8FC]/60"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-1 size-2.5 shrink-0 rounded-full border-2 transition-colors ${
                            isActive
                              ? "border-[#03AFF7] bg-[#03AFF7] shadow-[0_0_0_4px_rgba(3,175,247,.14)]"
                              : "border-[#102A40]/25 bg-white"
                          }`}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <span
                              className={`text-[9px] font-extrabold tracking-[0.16em] uppercase ${
                                isActive ? "text-[#008FCB]" : "text-[#142B3D]/45"
                              }`}
                            >
                              {layer.meta}
                            </span>
                            <span className="font-mono text-[10px] font-bold text-[#102A40]/45 tabular-nums">
                              {layer.depth}
                            </span>
                          </span>
                          <span
                            className={`mt-1 block font-heading text-[15px] leading-snug font-extrabold tracking-[-0.02em] sm:text-base ${
                              isActive ? "text-[#102A40]" : "text-[#102A40]/70"
                            }`}
                          >
                            {layer.title}
                          </span>

                          <span
                            className={`grid transition-all duration-500 ease-out ${
                              isActive
                                ? "grid-rows-[1fr] opacity-100"
                                : "grid-rows-[0fr] opacity-0"
                            }`}
                          >
                            <span className="overflow-hidden">
                              <span
                                id={`strata-panel-${layer.id}`}
                                className="block pt-2 text-xs leading-[1.7] text-[#142B3D]/70"
                              >
                                {layer.detail}
                              </span>
                            </span>
                          </span>
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#102A40]/10 px-4 py-3 text-[8px] font-bold tracking-[0.14em] text-[#142B3D]/40 uppercase sm:px-5">
                <span className="inline-flex items-center gap-2">
                  <span className="size-1 rounded-full bg-[#03AFF7]" />
                  Depth references illustrative
                </span>
                <span className="font-mono">02 States</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="border border-[#102A40]/12 bg-white px-4 py-3.5">
                <span className="block font-mono text-[9px] font-bold text-[#03AFF7] tabular-nums">
                  01
                </span>
                <p className="mt-1 font-heading text-xs font-extrabold text-[#102A40]">
                  Regional geology
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#142B3D]/60">
                  Piedmont &amp; Blue Ridge bedrock experience.
                </p>
              </div>
              <div className="border border-[#102A40]/12 bg-white px-4 py-3.5">
                <span className="block font-mono text-[9px] font-bold text-[#03AFF7] tabular-nums">
                  02
                </span>
                <p className="mt-1 font-heading text-xs font-extrabold text-[#102A40]">
                  One crew standard
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#142B3D]/60">
                  Drilling through pump commissioning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
