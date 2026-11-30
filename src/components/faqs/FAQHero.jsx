import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";
import {
  animatePageEntrance,
  useGsapContext,
} from "../../animations/pageAnimations.js";
import { companyInfo } from "../../data/navigation.js";

export default function FAQHero() {
  const heroRef = useRef(null);

  useGsapContext(heroRef, ({ prefersReducedMotion, scope }) => {
    animatePageEntrance(scope, prefersReducedMotion);
  });

  return (
    <section
      ref={heroRef}
      className="relative isolate overflow-hidden bg-[#0A2233] text-white"
    >
      <div className="hero-water-glow pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="home-blueprint-grid pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-120px] size-[420px] rounded-full border border-[#03AFF7]/20 shadow-[0_0_0_34px_rgba(3,175,247,.04),0_0_0_74px_rgba(3,175,247,.03)]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 2400 200"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-6 h-[150px] w-full opacity-40"
      >
        <path
          fill="rgba(3,175,247,0.14)"
          d="M0,118 C 200,62 400,168 600,116 C 800,64 1000,170 1200,118 C 1400,62 1600,168 1800,116 C 2000,64 2200,170 2400,118 L2400,200 L0,200 Z"
        />
      </svg>

      <div className="relative mx-auto max-w-[1320px] px-4 pt-[88px] pb-14 sm:px-8 sm:pt-[92px] sm:pb-16 lg:px-12 lg:pt-[108px] lg:pb-20">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="page-hero-stagger inline-flex items-center gap-2.5 text-[9px] font-extrabold tracking-[0.24em] text-[#8CE0FF] uppercase sm:text-[10px]">
              <span className="h-px w-6 bg-[#03AFF7]" />
              Support · Answers · Est. 1973
            </div>
            <h1 className="page-hero-stagger mt-4 font-heading text-[clamp(2.5rem,6vw,4.6rem)] leading-[0.94] font-extrabold tracking-[-0.06em] text-white [text-wrap:balance]">
              Questions about{" "}
              <span className="font-display font-semibold tracking-[-0.045em] text-[#03AFF7] italic">
                what lies below.
              </span>
            </h1>
            <p className="page-hero-stagger mt-5 max-w-[540px] text-sm leading-[1.8] text-white/65 sm:text-base">
              Quick answers about wells, pumps, hydrofracturing, and geothermal
              work across Northeast Georgia and Upstate South Carolina.
            </p>
          </div>

          <div className="page-hero-stagger lg:col-span-5">
            <div className="border border-white/15 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-3">
                <span className="text-[9px] font-extrabold tracking-[0.2em] text-white/45 uppercase">
                  Direct line
                </span>
                <span className="font-mono text-[9px] font-bold tracking-[0.14em] text-[#8CE0FF] uppercase">
                  Est. 1973
                </span>
              </div>
              <a
                href={companyInfo.phoneHref}
                className="mt-4 flex items-center gap-3 font-heading text-[clamp(1.5rem,4vw,1.9rem)] leading-none font-extrabold tracking-[-0.03em] text-white transition-colors hover:text-[#8CE0FF]"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#03AFF7]/40 bg-[#03AFF7]/10 text-[#8CE0FF]">
                  <Phone size={15} aria-hidden="true" />
                </span>
                <span className="tabular-nums">{companyInfo.phoneDisplay}</span>
              </a>
              <p className="mt-3 text-[11.5px] leading-relaxed text-white/50">
                Ask a driller directly — no phone tree, no call centre. Or send
                your site details and we&apos;ll review the scope.
              </p>
              <Link
                to="/request-estimate"
                className="group mt-4 inline-flex min-h-10 items-center gap-2 border-b border-[#03AFF7]/60 pb-0.5 text-[10px] font-extrabold tracking-[0.16em] text-[#8CE0FF] uppercase transition-colors hover:border-white hover:text-white"
              >
                Request an estimate
                <ArrowUpRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
