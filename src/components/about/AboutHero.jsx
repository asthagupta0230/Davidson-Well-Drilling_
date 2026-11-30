import { useRef } from "react";
import { homeMedia } from "../../data/homeMedia.js";
import { companyInfo } from "../../data/navigation.js";
import { useGsapContext } from "../../animations/pageAnimations.js";

const frames = [
  {
    src: homeMedia.heroRig.src,
    alt: homeMedia.heroRig.alt,
    label: "Rig on site",
    meta: "Field unit",
  },
  {
    src: homeMedia.introField.src,
    alt: homeMedia.introField.alt,
    label: "Wellhead & pump",
    meta: "Completion",
  },
  {
    src: homeMedia.serviceGeothermal.src,
    alt: homeMedia.serviceGeothermal.alt,
    label: "Ground loops",
    meta: "Geothermal",
  },
];

export default function AboutHero() {
  const heroRef = useRef(null);

  useGsapContext(heroRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(scope.querySelectorAll(".about-line"), {
      yPercent: 114,
      duration: 1,
      stagger: 0.08,
      ease: "power4.out",
      delay: 0.05,
    });

    gsap.from(scope.querySelectorAll(".about-fade"), {
      opacity: 0,
      y: 18,
      duration: 0.7,
      stagger: 0.07,
      ease: "power3.out",
      delay: 0.35,
    });
  });

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b border-[#102A40]/10 bg-[#F2F8FC] pt-9 pb-10 sm:pt-12 sm:pb-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(3,175,247,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(3,175,247,0.07)_1px,transparent_1px)] [background-size:52px_52px]"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="about-fade flex flex-wrap items-center justify-between gap-2 border-b border-[#102A40]/12 pb-4 text-[9px] font-extrabold tracking-[0.22em] text-[#008FCB] uppercase sm:text-[10px]">
          <span className="inline-flex items-center gap-3">
            <span className="h-px w-7 bg-[#03AFF7]" />
            About us · established 1973
          </span>
          <span className="text-[#142B3D]/55">Record 02 / Field archive</span>
        </div>

        <div className="grid grid-cols-1 items-end gap-6 pt-7 sm:pt-9 lg:grid-cols-12 lg:gap-8">
          <h1 className="lg:col-span-8">
            <span className="sr-only">
              Fifty years in the ground. About Davidson Well Drilling, established
              1973.
            </span>
            {["Fifty years", "in the"].map((line) => (
              <span key={line} className="block overflow-hidden">
                <span
                  aria-hidden="true"
                  className="about-line block font-heading text-[clamp(42px,7.4vw,96px)] leading-[0.88] font-extrabold tracking-[-0.065em] text-[#102A40] uppercase"
                >
                  {line}
                </span>
              </span>
            ))}
            <span className="block overflow-hidden pb-2">
              <span
                aria-hidden="true"
                className="about-line block font-display text-[clamp(52px,8.6vw,114px)] leading-[0.84] font-semibold tracking-[-0.05em] text-[#008FCB] italic"
              >
                ground.
              </span>
            </span>
          </h1>

          <div className="lg:col-span-4 lg:pb-3">
            <p className="about-fade max-w-[380px] text-sm leading-[1.8] text-[#142B3D]/80 sm:text-base">
              Davidson Well Drilling has served {companyInfo.serviceRegionSummary}{" "}
              since {companyInfo.established} — water wells, pumps,
              hydrofracturing, and geothermal ground loops.
            </p>
            <ul className="about-fade mt-5 grid gap-1.5 text-[9px] font-extrabold tracking-[0.16em] text-[#142B3D]/65 uppercase">
              <li className="flex items-center gap-2">
                <span className="size-1 rotate-45 bg-[#03AFF7]" />
                Est. {companyInfo.established}
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1 rotate-45 bg-[#03AFF7]" />
                Two states · one crew
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1 rotate-45 bg-[#03AFF7]" />
                Full-scope services
              </li>
            </ul>
          </div>
        </div>

        {/* Compact photo index strip */}
        <div className="about-fade mt-8 grid grid-cols-3 gap-2 border-t border-[#102A40]/12 pt-5 sm:mt-10 sm:gap-5">
          {frames.map((frame, index) => (
            <figure key={frame.label} className="group min-w-0">
              <div className="mb-2 flex items-baseline justify-between gap-2">
                <span className="font-mono text-[9px] font-bold tabular-nums text-[#03AFF7]">
                  0{index + 1}
                </span>
                <span className="hidden text-[8px] font-extrabold tracking-[0.14em] text-[#142B3D]/45 uppercase sm:block">
                  {frame.meta}
                </span>
              </div>
              <div className="overflow-hidden rounded-[3px] bg-[#102A40]">
                <img
                  src={frame.src}
                  alt={frame.alt}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </div>
              <figcaption className="mt-2 truncate text-[9px] font-extrabold tracking-[0.1em] text-[#102A40] uppercase sm:text-[10px]">
                {frame.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
