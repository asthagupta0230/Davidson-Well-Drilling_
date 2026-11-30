import { useRef } from "react";
import { Phone } from "lucide-react";
import {
  animatePageEntrance,
  useGsapContext,
} from "../../animations/pageAnimations.js";
import { companyInfo } from "../../data/navigation.js";

const STEPS = [
  {
    number: "01",
    title: "Send the property details",
    note: "Location, service required, and anything you already know about the site.",
  },
  {
    number: "02",
    title: "We review the scope",
    note: "Drilling, pump, fracture, or ground loop work — assessed against the terrain.",
  },
  {
    number: "03",
    title: "Agree the next step",
    note: "A site visit or service scheduling, confirmed with the office directly.",
  },
];

const PROJECT_TAGS = ["Residential", "Commercial", "Agricultural", "Geothermal"];

export default function EstimateHero() {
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
        className="pointer-events-none absolute -top-40 -left-24 size-[380px] rounded-full border border-[#03AFF7]/15 shadow-[0_0_0_30px_rgba(3,175,247,.035),0_0_0_68px_rgba(3,175,247,.025)]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 2400 200"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-8 h-[140px] w-full opacity-35"
      >
        <path
          fill="rgba(3,175,247,0.14)"
          d="M0,118 C 200,62 400,168 600,116 C 800,64 1000,170 1200,118 C 1400,62 1600,168 1800,116 C 2000,64 2200,170 2400,118 L2400,200 L0,200 Z"
        />
      </svg>

      <div className="relative mx-auto max-w-[1320px] px-4 pt-[88px] pb-14 sm:px-8 sm:pt-[92px] lg:px-12 lg:pt-[108px] lg:pb-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="page-hero-stagger inline-flex items-center gap-2.5 text-[9px] font-extrabold tracking-[0.24em] text-[#8CE0FF] uppercase sm:text-[10px]">
              <span className="h-px w-6 bg-[#03AFF7]" />
              Project inquiry · Est. 1973
            </div>

            <h1 className="page-hero-stagger mt-4 max-w-[620px] font-heading text-[clamp(2.5rem,5.6vw,4.4rem)] leading-[0.95] font-extrabold tracking-[-0.06em] text-white [text-wrap:balance]">
              Tell us about{" "}
              <span className="font-display font-semibold tracking-[-0.045em] text-[#03AFF7] italic">
                the ground.
              </span>
            </h1>

            <p className="page-hero-stagger mt-5 max-w-[500px] text-sm leading-[1.8] text-white/65 sm:text-base">
              Share your property location and service requirement across
              Northeast Georgia or Upstate South Carolina. The office reviews
              every inquiry directly — no call centre in between.
            </p>

            <div className="page-hero-stagger mt-7 flex flex-wrap gap-2">
              {PROJECT_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[9px] font-extrabold tracking-[0.16em] text-white/65 uppercase"
                >
                  <span aria-hidden="true" className="size-1 rounded-full bg-[#03AFF7]" />
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={companyInfo.phoneHref}
              className="page-hero-stagger mt-8 inline-flex items-center gap-3 border-t border-white/12 pt-5 pr-4 text-left transition-colors hover:text-[#8CE0FF]"
            >
              <span className="grid size-9 place-items-center rounded-full border border-[#03AFF7]/40 bg-[#03AFF7]/10 text-[#8CE0FF]">
                <Phone size={15} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[8px] font-extrabold tracking-[0.2em] text-white/40 uppercase">
                  Prefer to talk it through?
                </span>
                <span className="mt-1 block font-heading text-sm font-extrabold tabular-nums">
                  {companyInfo.phoneDisplay}
                </span>
              </span>
            </a>
          </div>

          <div className="page-hero-stagger lg:col-span-5">
            <div className="border border-white/15 bg-white/[0.04] backdrop-blur-sm">
              <div className="flex items-center justify-between gap-3 border-b border-white/12 px-5 py-3.5">
                <span className="text-[9px] font-extrabold tracking-[0.2em] text-white/50 uppercase">
                  What happens next
                </span>
                <span className="font-mono text-[9px] font-bold text-[#8CE0FF] tabular-nums">
                  01 — 03
                </span>
              </div>

              <ol>
                {STEPS.map((step, index) => (
                  <li
                    key={step.number}
                    className={`flex gap-3.5 px-5 py-4 ${
                      index < STEPS.length - 1 ? "border-b border-white/10" : ""
                    }`}
                  >
                    <span className="mt-0.5 font-mono text-[10px] font-bold text-[#03AFF7] tabular-nums">
                      {step.number}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-heading text-[13.5px] font-extrabold text-white">
                        {step.title}
                      </span>
                      <span className="mt-1 block text-[11.5px] leading-[1.6] text-white/50">
                        {step.note}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>

              <div className="border-t border-white/10 px-5 py-3.5">
                <span className="font-mono text-[8px] font-bold tracking-[0.16em] text-white/35 uppercase">
                  Serving NE Georgia &amp; Upstate SC
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
