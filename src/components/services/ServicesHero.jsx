import { useRef } from "react";
import { detailedServices } from "../../data/services.js";
import {
  animatePageEntrance,
  useGsapContext,
} from "../../animations/pageAnimations.js";
import { homeMedia } from "../../data/homeMedia.js";

export default function ServicesHero() {
  const heroRef = useRef(null);

  useGsapContext(heroRef, ({ prefersReducedMotion, scope }) => {
    animatePageEntrance(scope, prefersReducedMotion);
  });

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#F2F8FC] pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16"
    >
      {/* Subtle Technical Grid */}
      <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(3,175,247,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(3,175,247,0.08)_1px,transparent_1px)] [background-size:56px_56px]" />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-5 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="page-hero-stagger inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[0.18em] text-[#008FCB] uppercase sm:text-[11px]">
              <span className="h-px w-6 bg-[#03AFF7]" />
              OUR SERVICES · EST. 1973
            </div>

            <h1 className="page-hero-stagger mt-3 max-w-[850px] font-heading text-[clamp(38px,6vw,76px)] font-extrabold leading-[0.96] tracking-[-0.06em] text-[#102A40] [text-wrap:balance]">
              Work built for the ground beneath you.
            </h1>
          </div>

          <div className="lg:col-span-4">
            <p className="page-hero-stagger max-w-[390px] text-sm leading-[1.7] text-[#142B3D]/80 sm:text-base">
              Water wells, pumps, hydrofracturing, and geothermal loops across {" "}
              Northeast Georgia and Upstate South Carolina.
            </p>
          </div>
        </div>

        {/* Wide Drilling Photograph + Jump Navigation Strip */}
        <div className="page-hero-mask group relative mt-7 overflow-hidden rounded-[12px] bg-[#102A40] sm:mt-9 sm:rounded-[16px]">
          <img
            src={homeMedia.heroRig.src}
            alt={homeMedia.heroRig.alt}
            loading="lazy"
            className="aspect-[16/8] min-h-[190px] w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02] sm:aspect-[21/8] sm:min-h-[260px]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#102A40]/65 via-[#102A40]/15 to-transparent" />
          <div className="page-hero-stagger absolute bottom-4 left-4 max-w-[80%] text-white sm:bottom-7 sm:left-8">
            <span className="block text-[9px] font-extrabold tracking-[0.18em] text-[#8CE0FF] uppercase sm:text-[10px]">
              Davidson Well Drilling · Est. 1973
            </span>
            <span className="mt-1 block font-heading text-lg font-extrabold sm:text-2xl">
              Field expertise, from well to loop.
            </span>
          </div>
        </div>

        {/* Service Quick-Jump Anchor Bar */}
        <div className="page-hero-stagger mt-5 flex gap-2 overflow-x-auto pb-2 sm:mt-6 sm:flex-wrap sm:overflow-visible">
          {detailedServices.map((srv) => (
            <a
              key={srv.id}
              href={`#${srv.id}`}
              className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-[#102A40]/12 bg-white px-4 py-2 text-[11px] font-bold text-[#102A40] transition-colors hover:border-[#03AFF7] hover:text-[#008FCB] sm:text-xs"
            >
              <span className="text-[#03AFF7]">{srv.number}</span>
              <span>{srv.title}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
