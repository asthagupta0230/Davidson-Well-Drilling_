import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";
import Navbar from "../../common/Navbar.jsx";
import SubsurfaceCanvas from "./SubsurfaceCanvas.jsx";
import { companyInfo } from "../../../data/navigation.js";
import { homeMedia } from "../../../data/homeMedia.js";
import { useGsapContext } from "../../../animations/pageAnimations.js";

export default function Hero() {
  const heroRef = useRef(null);

  useGsapContext(heroRef, ({ gsap, prefersReducedMotion }) => {
    if (prefersReducedMotion) return;

    // Animate transform only so hero headline and CTAs are immediately visible on first paint
    gsap.from(".hero-stagger", {
      y: 12,
      duration: 0.45,
      stagger: 0.06,
      ease: "power2.out",
      clearProps: "transform",
    });
  });

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative isolate flex min-h-[680px] flex-col justify-between overflow-hidden bg-[#102A40] text-white lg:min-h-[780px]"
    >
      {/* Background Layer 1: Wide Field Drilling Photography */}
      <div className="pointer-events-none absolute inset-0 -z-30 bg-[#102A40]">
        <img
          src={homeMedia.heroRig.src}
          alt={homeMedia.heroRig.alt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-70"
        />
      </div>

      {/* Background Layer 2: Navy Contrast Scrim preserving right-side drilling visibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(100deg,rgba(16,42,64,0.94)_0%,rgba(16,42,64,0.82)_44%,rgba(20,43,61,0.48)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-44 bg-gradient-to-t from-[#102A40] via-[#102A40]/60 to-transparent"
      />

      {/* Background Layer 3: Subtle Three.js Borehole & GLSL Strata Ripples */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <SubsurfaceCanvas />
      </div>

      {/* Top Navigation */}
      <Navbar variant="hero" />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 items-center px-6 py-16 sm:px-10 sm:py-20 lg:px-12 lg:py-24">
        <div className="max-w-[740px]">
          <p className="hero-stagger text-xs font-bold tracking-[0.14em] text-[#03AFF7] uppercase">
            Davidson Well Drilling, Inc. · Established {companyInfo.established}
          </p>

          <h1 className="hero-stagger mt-5 max-w-[720px] font-heading text-[clamp(2.5rem,5vw,4.25rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white [text-wrap:balance]">
            Water Well &amp; Geothermal Drilling Built for Generations.
          </h1>

          <p className="hero-stagger mt-6 max-w-[560px] text-base leading-[1.7] text-white/90 sm:text-lg">
            Fresh water well drilling, water pump service, hydrofracturing, and
            vertical geothermal ground loop installation across{" "}
            {companyInfo.serviceRegionSummary}.
          </p>

          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/request-estimate"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[6px] bg-[#03AFF7] px-6 py-3.5 text-sm font-extrabold text-white transition-colors duration-200 hover:bg-[#008FCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
            >
              <span>Request an Estimate</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>

            <a
              href={companyInfo.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[6px] border border-white/40 bg-[#142B3D]/90 px-5 py-3.5 text-sm font-bold text-white transition-colors duration-200 hover:border-[#03AFF7] hover:bg-[#142B3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
            >
              <Phone size={16} className="text-[#03AFF7]" aria-hidden="true" />
              <span className="tabular-nums">{companyInfo.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Subsurface Anchor Row */}
      <div className="relative z-10 border-t border-white/15 bg-[#102A40]/90">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-6 py-4 text-xs font-medium text-white/80 sm:px-10 lg:px-12">
          <span>
            Serving {companyInfo.serviceRegionSummary}
          </span>
          <span className="text-white/65">
            Water Wells · Pump Service · Hydrofracturing · Vertical Geothermal Loops
          </span>
        </div>
      </div>
    </section>
  );
}
