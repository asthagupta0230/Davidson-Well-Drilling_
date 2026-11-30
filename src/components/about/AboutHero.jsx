import { useRef } from "react";
import {
  animatePageEntrance,
  useGsapContext,
} from "../../animations/pageAnimations.js";
import { homeMedia } from "../../data/homeMedia.js";

export default function AboutHero() {
  const heroRef = useRef(null);

  useGsapContext(heroRef, ({ prefersReducedMotion, scope }) => {
    animatePageEntrance(scope, prefersReducedMotion);
  });

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-white pt-10 pb-12 sm:pt-14 sm:pb-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="page-hero-stagger inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[0.18em] text-[#008FCB] uppercase sm:text-[11px]">
              <span className="h-px w-6 bg-[#03AFF7]" />
              ESTABLISHED 1973 · ABOUT US
            </div>

            <h1 className="page-hero-stagger mt-3 max-w-[640px] font-heading text-[clamp(38px,6vw,72px)] font-extrabold leading-[0.97] tracking-[-0.06em] text-[#102A40] [text-wrap:balance]">
              Regional knowledge. <span className="font-display font-semibold italic text-[#008FCB]">Field experience.</span>
            </h1>

            <p className="page-hero-stagger mt-5 max-w-[470px] text-sm leading-[1.75] text-[#142B3D]/80 sm:text-base">
              Davidson has served Northeast Georgia and Upstate South Carolina since 1973, with water well, pump, hydrofracturing, and geothermal work.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="page-hero-mask relative mx-auto aspect-[1.15] max-w-[620px]">
              <div className="absolute top-[5%] left-[4%] h-[82%] w-[76%] overflow-hidden rounded-[14px] bg-[#102A40] shadow-[0_20px_48px_rgba(16,42,64,.16)] sm:rounded-[18px]">
                <img
                  src={homeMedia.heroRig.src}
                  alt={homeMedia.heroRig.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute right-0 bottom-[2%] z-10 h-[48%] w-[45%] overflow-hidden rounded-[12px] border-[5px] border-white bg-[#102A40] shadow-[0_18px_38px_rgba(16,42,64,.2)] sm:rounded-[16px] sm:border-[7px]">
                <img
                  src={homeMedia.introField.src}
                  alt={homeMedia.introField.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute top-[1%] right-[1%] z-20 grid size-[72px] place-items-center rounded-full border border-[#008FCB]/25 bg-white text-center text-[8px] font-extrabold tracking-[0.14em] text-[#008FCB] uppercase shadow-lg sm:size-[86px]">
                <span>Davidson<strong className="mt-1 block font-heading text-lg tracking-[-0.06em] text-[#102A40]">1973</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
