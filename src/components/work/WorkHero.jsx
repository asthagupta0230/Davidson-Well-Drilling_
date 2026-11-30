import { useRef } from "react";
import {
  animatePageEntrance,
  useGsapContext,
} from "../../animations/pageAnimations.js";

export default function WorkHero() {
  const heroRef = useRef(null);

  useGsapContext(heroRef, ({ prefersReducedMotion, scope }) => {
    animatePageEntrance(scope, prefersReducedMotion);
  });

  return (
    <section
      ref={heroRef}
      className="bg-[#102A40] pt-10 pb-12 text-white sm:pt-14 sm:pb-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-5 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <div className="page-hero-stagger inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[0.18em] text-[#03AFF7] uppercase sm:text-[11px]">
              <span className="h-px w-6 bg-[#03AFF7]" />
              OUR WORK · FIELD CAPABILITIES
            </div>
            <h1 className="page-hero-stagger mt-3 max-w-[850px] font-heading text-[clamp(38px,6vw,72px)] font-extrabold leading-[0.96] tracking-[-0.06em] text-white [text-wrap:balance]">
              The work speaks <span className="font-display font-semibold italic text-[#03AFF7]">from below.</span>
            </h1>
          </div>

          <div className="lg:col-span-4">
            <p className="page-hero-stagger max-w-[410px] text-sm leading-[1.7] text-white/75 sm:text-base">
              Field operations across Northeast Georgia and Upstate South Carolina.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
