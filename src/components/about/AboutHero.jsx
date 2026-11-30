import { useRef } from "react";
import { homeMedia } from "../../data/homeMedia.js";
import { companyInfo } from "../../data/navigation.js";
import { useGsapContext } from "../../animations/pageAnimations.js";

const RECORD = [
  { label: "Established", value: "1973" },
  { label: "Territory", value: "NE Georgia · Upstate SC" },
  { label: "Core trades", value: "04" },
  { label: "Service lines", value: "07" },
];

const FRAMES = [
  {
    src: homeMedia.heroRig.src,
    alt: homeMedia.heroRig.alt,
    label: "Rig on site",
    meta: "Northeast Georgia",
    caption: "Rig set up on a wooded hillside property.",
  },
  {
    src: homeMedia.introField.src,
    alt: homeMedia.introField.alt,
    label: "Wellhead & pump",
    meta: "Completion",
  },
  {
    src: homeMedia.serviceHydrofracturing.src,
    alt: homeMedia.serviceHydrofracturing.alt,
    label: "Hydrofracturing",
    meta: "Bedrock",
  },
];

export default function AboutHero() {
  const heroRef = useRef(null);

  useGsapContext(heroRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(scope.querySelectorAll(".about-line"), {
      yPercent: 114,
      duration: 1,
      stagger: 0.09,
      ease: "power4.out",
      delay: 0.05,
    });

    gsap.from(scope.querySelectorAll(".about-fade"), {
      opacity: 0,
      y: 18,
      duration: 0.7,
      stagger: 0.06,
      ease: "power3.out",
      delay: 0.32,
    });

    gsap.from(scope.querySelectorAll(".about-frame"), {
      opacity: 0,
      y: 26,
      duration: 0.9,
      stagger: 0.1,
      ease: "power3.out",
      delay: 0.28,
      scrollTrigger: { trigger: scope, start: "top 92%", once: true },
    });
  });

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#F2F8FC] pb-12 pt-10 sm:pb-16 sm:pt-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(3,175,247,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(3,175,247,0.07)_1px,transparent_1px)] [background-size:52px_52px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-140px] size-[420px] rounded-full border border-[#03AFF7]/12"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        {/* Record rule */}
        <div className="about-fade flex flex-wrap items-center justify-between gap-2 border-b border-[#102A40]/12 pb-3.5 font-mono text-[9px] font-bold tracking-[0.18em] text-[#008FCB] uppercase">
          <span className="inline-flex items-center gap-2.5">
            <span className="size-1.5 rotate-45 bg-[#03AFF7]" />
            File 02 — Company record
          </span>
          <span className="text-[#142B3D]/45">
            Est. 1973 · Northeast Georgia / Upstate SC
          </span>
        </div>

        <div className="grid grid-cols-1 items-end gap-8 pt-8 sm:pt-10 lg:grid-cols-12 lg:gap-10">
          {/* Headline */}
          <div className="lg:col-span-7">
            <span className="about-fade inline-flex items-center gap-3 text-[9px] font-extrabold tracking-[0.24em] text-[#008FCB] uppercase sm:text-[10px]">
              <span className="h-px w-7 bg-[#03AFF7]" />
              About us
            </span>

            <h1 className="mt-4">
              <span className="sr-only">
                Five decades, same ground. Davidson Well Drilling, established
                1973.
              </span>
              <span className="block overflow-hidden">
                <span
                  aria-hidden="true"
                  className="about-line block font-heading text-[clamp(44px,7.2vw,88px)] leading-[0.9] font-extrabold tracking-[-0.06em] text-[#102A40]"
                >
                  Five decades,
                </span>
              </span>
              <span className="-mt-[0.06em] block overflow-hidden pb-1">
                <span
                  aria-hidden="true"
                  className="about-line block font-display text-[clamp(52px,8.6vw,108px)] leading-[0.86] font-semibold tracking-[-0.05em] text-[#008FCB] italic"
                >
                  same ground.
                </span>
              </span>
            </h1>

            <p className="about-fade mt-6 max-w-[430px] text-[13.5px] leading-[1.75] text-[#142B3D]/75">
              Water wells, pumps, hydrofracturing and geothermal loops — worked
              from the same region since 1973.
            </p>
          </div>

          {/* Record card */}
          <div className="lg:col-span-5">
            <div className="about-fade border border-[#102A40]/12 bg-white">
              <div className="flex items-center justify-between gap-3 border-b border-[#102A40]/10 px-4 py-2.5">
                <span className="text-[8.5px] font-extrabold tracking-[0.2em] text-[#142B3D]/45 uppercase">
                  Company record
                </span>
                <span className="font-mono text-[8.5px] font-bold text-[#03AFF7] tabular-nums">
                  1973 / —
                </span>
              </div>

              <dl>
                {RECORD.map((row, index) => (
                  <div
                    key={row.label}
                    className={`flex items-baseline justify-between gap-4 px-4 py-3 ${
                      index < RECORD.length - 1 ? "border-b border-[#102A40]/8" : ""
                    }`}
                  >
                    <dt className="text-[9px] font-extrabold tracking-[0.16em] text-[#142B3D]/45 uppercase">
                      {row.label}
                    </dt>
                    <dd className="text-right font-heading text-[12.5px] font-extrabold tracking-[-0.01em] text-[#102A40]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="flex items-center justify-between gap-3 bg-[#F2F8FC] px-4 py-2.5">
                <span className="inline-flex items-center gap-2 text-[8.5px] font-extrabold tracking-[0.16em] text-[#008FCB] uppercase">
                  <span className="size-1 rotate-45 bg-[#03AFF7]" />
                  Two states · one crew
                </span>
                <span className="font-mono text-[8.5px] font-bold text-[#142B3D]/35 tabular-nums">
                  01 / 02
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Photographic record */}
        <div className="mt-9 grid grid-cols-1 gap-3 sm:mt-12 lg:aspect-[16/7.4] lg:grid-cols-12 lg:gap-4">
          <figure className="about-frame group relative overflow-hidden bg-[#102A40] lg:col-span-8 lg:h-full">
            <img
              src={FRAMES[0].src}
              alt={FRAMES[0].alt}
              loading="eager"
              decoding="async"
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] lg:aspect-auto lg:h-full"
            />

            {/* Passport-style stamp */}
            <span
              aria-hidden="true"
              className="absolute top-4 right-4 grid size-[74px] -rotate-6 place-items-center rounded-full border border-[#8CE0FF]/45 bg-[#0A2233]/45 text-center font-mono text-[#8CE0FF] backdrop-blur-[2px] sm:size-[86px]"
            >
              <span className="block leading-none">
                <span className="block text-[7px] font-bold tracking-[0.22em]">EST.</span>
                <span className="mt-1 block font-heading text-[19px] leading-none font-extrabold tracking-[-0.02em] sm:text-[22px]">
                  1973
                </span>
                <span className="mt-1 block text-[6.5px] font-bold tracking-[0.2em] text-[#8CE0FF]/60">
                  GEORGIA
                </span>
              </span>
            </span>

            <figcaption className="absolute bottom-3 left-3 max-w-[240px] border border-white/15 bg-[#0A2233]/85 px-3 py-2 backdrop-blur-md sm:bottom-4 sm:left-4">
              <span className="block font-mono text-[8px] font-bold tracking-[0.16em] text-[#8CE0FF] uppercase">
                01 — {FRAMES[0].meta}
              </span>
              <span className="mt-1 block text-[11px] leading-snug text-white/75">
                {FRAMES[0].caption}
              </span>
            </figcaption>
          </figure>

          <div className="grid grid-cols-2 gap-3 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-2 lg:gap-4">
            {FRAMES.slice(1).map((frame, index) => (
              <figure
                key={frame.label}
                className="about-frame group relative overflow-hidden bg-[#102A40] lg:h-full"
              >
                <img
                  src={frame.src}
                  alt={frame.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] lg:aspect-auto lg:h-full"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-[linear-gradient(0deg,rgba(7,22,35,.9),rgba(7,22,35,.55)_60%,transparent)] px-3 pt-6 pb-2.5">
                  <span className="text-[9px] font-extrabold tracking-[0.1em] text-white uppercase">
                    {frame.label}
                  </span>
                  <span className="font-mono text-[8px] font-bold text-[#8CE0FF] uppercase">
                    0{index + 2}
                  </span>
                </div>
              </figure>
            ))}
          </div>
        </div>

        <div className="about-fade mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#102A40]/12 pt-3 font-mono text-[8.5px] font-bold tracking-[0.16em] text-[#142B3D]/40 uppercase">
          <span>{companyInfo.name}</span>
          <span>Field record · 1973 to present</span>
        </div>
      </div>
    </section>
  );
}
