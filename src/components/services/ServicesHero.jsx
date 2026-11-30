import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { detailedServices } from "../../data/services.js";
import { serviceChapters } from "../../data/serviceStories.js";
import ShaderCanvas from "./ShaderCanvas.jsx";
import { WATER_FRAGMENT } from "./shaders.js";
import { useGsapContext } from "../../animations/pageAnimations.js";

const chapterById = Object.fromEntries(
  serviceChapters.map((chapter) => [chapter.id, chapter])
);

export default function ServicesHero() {
  const heroRef = useRef(null);

  useGsapContext(heroRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(scope.querySelectorAll(".hero-line-inner"), {
      yPercent: 118,
      duration: 1.1,
      stagger: 0.09,
      ease: "power4.out",
      delay: 0.1,
    });

    gsap.from(scope.querySelectorAll(".hero-fade"), {
      opacity: 0,
      y: 20,
      duration: 0.8,
      stagger: 0.08,
      ease: "power3.out",
      delay: 0.5,
    });
  });

  return (
    <section
      ref={heroRef}
      className="relative isolate overflow-hidden bg-[#102A40] text-white"
    >
      <div className="absolute inset-0">
        <ShaderCanvas fragmentShader={WATER_FRAGMENT} speed={1} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(16,42,64,.62)_0%,rgba(16,42,64,.36)_48%,rgba(16,42,64,.94)_100%)]" />

      <div className="relative mx-auto max-w-[1280px] px-4 pt-[88px] pb-8 sm:px-8 sm:pt-[92px] lg:px-12 lg:pt-[108px]">
        <div className="hero-fade flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-5 text-[9px] font-extrabold tracking-[0.22em] text-white/70 uppercase sm:text-[10px]">
          <span className="inline-flex items-center gap-3">
            <span className="h-px w-7 bg-[#03AFF7]" />
            Our services · Vol. 05
          </span>
          <span className="tabular-nums">Est. 1973 · NE Georgia / Upstate SC</span>
        </div>

        <div className="grid grid-cols-1 gap-8 pt-8 pb-10 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pt-10 lg:pb-14">
          <h1 className="lg:col-span-8">
            <span className="sr-only">
              Everything starts below the surface. Five subsurface disciplines.
            </span>
            {["Everything", "starts"].map((line) => (
              <span key={line} className="block overflow-hidden">
                <span
                  aria-hidden="true"
                  className="hero-line-inner block font-heading text-[clamp(46px,9.4vw,132px)] leading-[0.86] font-extrabold uppercase tracking-[-0.065em] text-white"
                >
                  {line}
                </span>
              </span>
            ))}
            <span className="block overflow-hidden pb-2">
              <span
                aria-hidden="true"
                className="hero-line-inner block font-display text-[clamp(58px,12vw,172px)] leading-[0.82] font-semibold italic tracking-[-0.055em] text-[#03AFF7]"
              >
                below.
              </span>
            </span>
          </h1>

          <div className="lg:col-span-4 lg:pb-4">
            <p className="hero-fade max-w-[360px] text-sm leading-[1.8] text-white/80 sm:text-base">
              Five disciplines, one descent. From fresh water wells at the
              surface to geothermal loops and downhole pumps — planned around
              the ground beneath your property.
            </p>
            <div className="hero-fade mt-6 flex items-center gap-3 text-[10px] font-extrabold tracking-[0.16em] text-[#8CE0FF] uppercase">
              <span className="grid size-9 place-items-center rounded-full border border-white/25">
                <ArrowDown size={15} aria-hidden="true" className="animate-bounce" />
              </span>
              Scroll to descend
            </div>
          </div>
        </div>

        <nav
          aria-label="Service chapters"
          className="hero-fade grid grid-cols-2 gap-px overflow-hidden rounded-[8px] border border-white/15 bg-white/15 sm:grid-cols-3 lg:grid-cols-5"
        >
          {detailedServices.map((service) => {
            const chapter = chapterById[service.id];
            return (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="group relative flex flex-col justify-between gap-6 bg-[#102A40]/72 p-4 backdrop-blur-sm transition-colors duration-300 hover:bg-[#03AFF7]/16 sm:p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold tabular-nums text-[#03AFF7]">
                    {service.number}
                  </span>
                  <span className="text-[9px] font-bold tracking-[0.14em] text-white/45 tabular-nums group-hover:text-[#8CE0FF]">
                    {chapter?.depth}
                  </span>
                </div>
                <div>
                  <span className="block font-heading text-sm leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-base">
                    {chapter?.short ?? service.title}
                  </span>
                  <span className="mt-1 block text-[9px] font-bold tracking-[0.14em] text-white/45 uppercase">
                    Chapter {service.number}
                  </span>
                </div>
                <span className="absolute right-3 bottom-3 size-1.5 rotate-45 bg-[#03AFF7] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </a>
            );
          })}
        </nav>

        <p className="hero-fade mt-4 text-[9px] tracking-[0.14em] text-white/35 uppercase">
          Depth scale illustrative · serving Northeast Georgia &amp; Upstate South
          Carolina
        </p>
      </div>
    </section>
  );
}
