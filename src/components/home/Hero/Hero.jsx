import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import Navbar from "../../common/Navbar.jsx";
import DrillingCenterpiece from "./DrillingCenterpiece.jsx";
import { companyInfo } from "../../../data/navigation.js";
import { homeMedia } from "../../../data/homeMedia.js";

// Existing approved homepage headline, broken for editorial rhythm.
const HEADLINE_LINES = [
  "Water Well",
  "& Geothermal",
  "Drilling",
  "Built for",
  "Generations.",
];

// Three existing project photos arranged as an asymmetric collage.
// Positions and tilt apply from the lg breakpoint; below it they stack in a row.
const HERO_CARDS = [
  {
    src: homeMedia.heroRig.src,
    alt: homeMedia.heroRig.alt,
    caption: "Water Well Drilling",
    depth: 1,
    className: "lg:left-0 lg:top-0 lg:w-[40%] lg:-rotate-[4deg]",
  },
  {
    src: homeMedia.serviceGeothermal.src,
    alt: homeMedia.serviceGeothermal.alt,
    caption: "Geothermal Ground Loops",
    depth: 1.4,
    className: "lg:left-[18%] lg:bottom-0 lg:w-[38%] lg:rotate-[2.5deg]",
  },
  {
    src: homeMedia.introField.src,
    alt: homeMedia.introField.alt,
    caption: "Downhole Installation",
    depth: 0.6,
    className: "lg:right-0 lg:top-[22%] lg:w-[30%] lg:rotate-[5deg]",
  },
];

function HeroCard({ src, alt, caption, depth, className }) {
  return (
    <div className={`relative flex lg:absolute ${className}`}>
      <figure
        data-depth={depth}
        className="hero-card m-0 flex h-full w-full flex-col rounded-[12px] border border-white bg-white p-1.5 shadow-[0_22px_44px_-20px_rgba(16,42,64,0.45)] sm:p-2 lg:p-2.5"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="aspect-[4/3] w-full rounded-[8px] object-cover"
        />
        <figcaption className="px-1 pb-0.5 pt-2 text-[10px] font-bold uppercase leading-tight tracking-[0.08em] text-[#142B3D] line-clamp-2 sm:text-[11px] sm:tracking-[0.12em]">
          {caption}
        </figcaption>
      </figure>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const canTilt = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine)"
    ).matches;

    let detachParallax = () => {};

    // Attach pointer parallax only after the entrance finishes so the two never fight.
    function attachParallax() {
      const stage = section.querySelector(".hero-stage");
      const cards = gsap.utils.toArray(".hero-card", section);
      if (!stage || !cards.length) return () => {};

      const movers = cards.map((el) => ({
        depth: Number(el.dataset.depth) || 1,
        x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
      }));

      const onMove = (event) => {
        const rect = stage.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        movers.forEach((mover) => {
          mover.x(nx * 22 * mover.depth);
          mover.y(ny * 16 * mover.depth);
        });
      };
      const onLeave = () => {
        movers.forEach((mover) => {
          mover.x(0);
          mover.y(0);
        });
      };

      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onLeave);
      return () => {
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onLeave);
      };
    }

    const ctx = gsap.context(() => {
      // Reduced motion: leave content visible in its final state.
      if (reducedMotion) return;

      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          if (canTilt) detachParallax = attachParallax();
        },
      });

      timeline
        .from(".hero-reveal", {
          opacity: 0,
          y: 14,
          duration: 0.6,
          stagger: 0.08,
        })
        .from(
          ".hero-line",
          { yPercent: 110, duration: 0.9, stagger: 0.07 },
          "-=0.45"
        )
        .from(
          ".hero-stage",
          { opacity: 0, duration: 0.9, ease: "power2.out" },
          "<"
        )
        .from(
          ".hero-card",
          {
            opacity: 0,
            y: 34,
            duration: 0.9,
            stagger: 0.12,
            clearProps: "transform,opacity",
          },
          "-=0.8"
        );
    }, section);

    return () => {
      detachParallax();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#F2F8FC] text-[#102A40]"
    >
      {/* Navigation sits on a navy band so the existing navbar keeps its contrast. */}
      <div className="bg-[#102A40]">
        <Navbar variant="hero" />
      </div>

      {/* Soft pale-blue glow behind the composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_40%,rgba(3,175,247,0.14),rgba(3,175,247,0)_55%)]"
      />

      <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 pb-12 pt-10 sm:gap-12 sm:px-8 sm:pb-14 sm:pt-14 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:pb-12 lg:pt-12">
        {/* Copy */}
        <div className="relative z-10 lg:col-span-6">
          <p className="hero-reveal inline-flex flex-wrap items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#142B3D] sm:gap-3 sm:tracking-[0.18em]">
            <span aria-hidden="true" className="h-px w-6 bg-[#03AFF7] sm:w-8" />
            <span>Davidson Well Drilling, Inc. · Established {companyInfo.established}</span>
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.15rem,6.5vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.02em] text-[#102A40] sm:mt-6">
            {HEADLINE_LINES.map((line, index) => {
              const isLast = index === HEADLINE_LINES.length - 1;
              return (
                <span
                  key={line}
                  className="-mb-[0.06em] block overflow-hidden pb-[0.06em]"
                >
                  <span
                    className={`hero-line block ${
                      isLast ? "italic text-[#008FCB]" : ""
                    }`}
                  >
                    {line}
                  </span>
                </span>
              );
            })}
          </h1>

          <p className="hero-reveal mt-7 max-w-[500px] text-[16px] leading-[1.7] text-[#142B3D]/85 sm:text-lg">
            Fresh water wells, pump service, hydrofracturing, and vertical
            geothermal ground loops across {companyInfo.serviceRegionSummary}.
          </p>

          <div className="hero-reveal mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              to="/request-estimate"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-[6px] bg-[#03AFF7] px-7 py-3.5 text-sm font-extrabold text-[#102A40] transition-colors duration-200 hover:bg-[#008FCB] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008FCB] sm:w-auto"
            >
              <span>Request an Estimate</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>

            <Link
              to="/services"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-[6px] border border-[#102A40]/25 bg-white/70 px-6 py-3.5 text-sm font-bold text-[#102A40] transition-colors duration-200 hover:border-[#008FCB] hover:text-[#008FCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008FCB] sm:w-auto"
            >
              <span>Explore Services</span>
            </Link>
          </div>
        </div>

        {/* Collage: 3D centrepiece with floating photo cards */}
        <div className="hero-stage relative mx-auto w-full max-w-[600px] lg:col-span-6 lg:h-[560px] lg:max-w-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 hidden size-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(3,175,247,0.22),rgba(3,175,247,0))] lg:block"
          />

          <div className="relative h-[260px] w-full min-[420px]:h-[310px] sm:h-[380px] lg:absolute lg:inset-x-[8%] lg:inset-y-0 lg:h-auto">
            <DrillingCenterpiece />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-3 sm:mt-7 sm:gap-4 lg:pointer-events-none lg:absolute lg:inset-0 lg:mt-0 lg:block">
            {HERO_CARDS.map((card) => (
              <HeroCard key={card.caption} {...card} />
            ))}
          </div>
        </div>
      </div>

      {/* Service-area strip */}
      <div className="relative z-10 border-t border-[#102A40]/10 bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-8 gap-y-1.5 px-4 py-4 text-xs font-semibold text-[#142B3D]/85 sm:px-8 lg:px-12">
          <span>Serving {companyInfo.serviceRegionSummary}</span>
          <span className="text-[#142B3D]/65">
            Water Wells · Pump Service · Hydrofracturing · Vertical Geothermal Loops
          </span>
        </div>
      </div>
    </section>
  );
}
