import { useRef } from "react";
import {
  animatePageEntrance,
  useGsapContext,
} from "../../animations/pageAnimations.js";

export default function FAQHero() {
  const heroRef = useRef(null);

  useGsapContext(heroRef, ({ prefersReducedMotion, scope }) => {
    animatePageEntrance(scope, prefersReducedMotion);
  });

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b border-[#102A40]/10 bg-[#F2F8FC] pt-10 pb-10 sm:pt-14 sm:pb-14"
    >
      <div className="pointer-events-none absolute -top-28 right-[-90px] size-[360px] rounded-full border border-[#03AFF7]/15 shadow-[0_0_0_28px_rgba(3,175,247,.025),0_0_0_62px_rgba(3,175,247,.02)] sm:size-[420px]" />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="max-w-[740px]">
          <div className="page-hero-stagger inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[0.18em] text-[#008FCB] uppercase sm:text-[11px]">
            <span className="h-px w-6 bg-[#03AFF7]" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h1 className="page-hero-stagger mt-3 font-heading text-[clamp(38px,6vw,72px)] font-extrabold leading-[0.96] tracking-[-0.06em] text-[#102A40] [text-wrap:balance]">
            Questions about <span className="font-display font-semibold italic text-[#008FCB]">what lies below.</span>
          </h1>
          <p className="page-hero-stagger mt-4 max-w-[560px] text-sm leading-[1.7] text-[#142B3D]/75 sm:text-base">
            Quick answers about wells, pumps, hydrofracturing, and geothermal work.
          </p>
        </div>
      </div>
    </section>
  );
}
