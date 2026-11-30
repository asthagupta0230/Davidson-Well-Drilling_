import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Droplets } from "lucide-react";
import { homeMedia } from "../../../data/homeMedia.js";
import { useGsapContext } from "../../../animations/pageAnimations.js";

const CORE_SERVICES = [
  {
    number: "01",
    discipline: "Fresh Water Supply",
    title: "Water Well Drilling",
    to: "/services#water-well-drilling",
    image: homeMedia.serviceWellDrilling.src,
    alt: homeMedia.serviceWellDrilling.alt,
    depthLabel: "Borehole & Casing",
  },
  {
    number: "02",
    discipline: "Yield Enhancement",
    title: "Hydrofracturing",
    to: "/services#hydrofracturing",
    image: homeMedia.serviceHydrofracturing.src,
    alt: homeMedia.serviceHydrofracturing.alt,
    depthLabel: "Rock Fissure Flow",
  },
  {
    number: "03",
    discipline: "Thermal Exchange",
    title: "Geothermal Solutions",
    to: "/services#geothermal-ground-loop-system",
    image: homeMedia.serviceGeothermal.src,
    alt: homeMedia.serviceGeothermal.alt,
    depthLabel: "Vertical Closed Loop",
  },
  {
    number: "04",
    discipline: "Submersible Systems",
    title: "Pump & Downhole Service",
    to: "/services#downhole-installation",
    image: homeMedia.introField.src,
    alt: homeMedia.introField.alt,
    depthLabel: "Downhole Assembly",
  },
];

export default function ServicesShowcase() {
  const sectionRef = useRef(null);
  const stageImageRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState({});

  const activeService = CORE_SERVICES[activeIndex];

  // Auto-cycle showcase gently unless user interacts or prefers reduced motion
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CORE_SERVICES.length);
    }, 3800);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  // Entrance & ambient orbital ring choreography
  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(".core-srv-row", {
      opacity: 0,
      y: 18,
      duration: 0.6,
      stagger: 0.08,
      ease: "power3.out",
      immediateRender: false,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: scope,
        start: "top 84%",
        once: true,
      },
    });

    gsap.to(".core-orbital-ring", {
      rotation: 360,
      duration: 32,
      repeat: -1,
      ease: "none",
      transformOrigin: "50% 50%",
    });

    gsap.to(".core-stage-float", {
      y: -6,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });

  // Smooth compositor-only transition when active specimen changes
  useGsapContext(
    stageImageRef,
    ({ gsap, prefersReducedMotion }) => {
      if (prefersReducedMotion || !stageImageRef.current) return;

      gsap.fromTo(
        stageImageRef.current,
        { opacity: 0.4, scale: 1.08, y: 10 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.45,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    },
    [activeIndex]
  );

  const markImageFailed = (num) => {
    setFailedImages((prev) => ({ ...prev, [num]: true }));
  };

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden bg-[#102A40] py-16 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle architectural subsurface grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(3,175,247,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(3,175,247,0.12)_1px,transparent_1px)] [background-size:64px_64px]"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        {/* Clean Editorial Header (Zero verbose paragraph) */}
        <div className="flex flex-col items-start justify-between gap-5 border-b border-white/12 pb-8 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.14em] text-[#03AFF7] uppercase">
              Core Services
            </span>
            <h2 className="mt-2.5 font-heading text-[clamp(1.85rem,3.6vw,2.9rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white [text-wrap:balance]">
              Precision Subsurface Disciplines.
            </h2>
          </div>

          <Link
            to="/services"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap border-b-2 border-[#03AFF7] pb-1.5 text-sm font-bold text-[#8CE0FF] transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7]"
          >
            <span>View All Services</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric Split: Kinetic Index + Compact Animated Specimen Stage */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Cols: Interactive Editorial Service Rows with Compact Animated Thumbnails */}
          <div className="divide-y divide-white/12 border-b border-white/12 lg:col-span-7">
            {CORE_SERVICES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <Link
                  key={item.number}
                  to={item.to}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={`core-srv-row group flex items-center justify-between gap-3 py-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] sm:gap-5 sm:py-5 ${
                    isActive ? "text-white" : "text-white/75 hover:text-white"
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-5">
                    {/* Tabular Index */}
                    <span
                      className={`w-7 shrink-0 font-mono text-xs font-bold tabular-nums transition-colors duration-200 sm:text-sm ${
                        isActive ? "text-[#03AFF7]" : "text-white/40 group-hover:text-[#03AFF7]"
                      }`}
                    >
                      {item.number}
                    </span>

                    {/* Compact Animated Thumbnail */}
                    <div
                      className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-[8px] border transition-all duration-300 ease-out sm:h-14 sm:w-20 ${
                        isActive
                          ? "scale-105 border-[#03AFF7] shadow-[0_10px_24px_-8px_rgba(3,175,247,0.45)]"
                          : "border-white/15 opacity-75 group-hover:scale-105 group-hover:border-[#03AFF7]/60 group-hover:opacity-100"
                      }`}
                    >
                      {!failedImages[item.number] ? (
                        <img
                          src={item.image}
                          alt={item.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(item.number)}
                          className={`h-full w-full object-cover object-center transition-transform duration-500 ease-out ${
                            isActive ? "scale-110" : "group-hover:scale-105"
                          }`}
                        />
                      ) : (
                        <div className="grid h-full w-full place-items-center bg-[#142B3D] text-[#03AFF7]">
                          <Droplets size={16} aria-hidden="true" />
                        </div>
                      )}
                    </div>

                    {/* Title & Short Discipline Label (No detailed descriptions) */}
                    <div className="min-w-0">
                      <span className="block truncate text-[11px] font-semibold tracking-[0.08em] text-[#8CE0FF]/85">
                        {item.discipline}
                      </span>
                      <h3
                        className={`mt-0.5 truncate font-heading text-lg font-extrabold tracking-[-0.02em] transition-transform duration-200 sm:text-2xl ${
                          isActive
                            ? "translate-x-1 text-white"
                            : "group-hover:translate-x-1 group-hover:text-white"
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Interactive Arrow */}
                  <span
                    aria-hidden="true"
                    className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-200 sm:size-10 ${
                      isActive
                        ? "border-[#03AFF7] bg-[#03AFF7] text-[#102A40]"
                        : "border-white/15 bg-white/5 text-white/75 group-hover:border-[#03AFF7] group-hover:bg-[#03AFF7] group-hover:text-[#102A40]"
                    }`}
                  >
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Right 5 Cols: Kinetic Subsurface Specimen Stage (Compact Framed Image + Orbital Motion) */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="relative flex w-full max-w-[380px] flex-col items-center justify-center rounded-[16px] border border-white/12 bg-[#142B3D]/90 p-6 sm:p-8">
              {/* Animated Concentric Borehole Target Rings */}
              <svg
                viewBox="0 0 320 260"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
              >
                <g className="core-orbital-ring">
                  <circle
                    cx="160"
                    cy="118"
                    r="102"
                    stroke="#03AFF7"
                    strokeOpacity="0.25"
                    strokeWidth="1"
                    strokeDasharray="6 8"
                  />
                  <circle
                    cx="160"
                    cy="118"
                    r="78"
                    stroke="#8CE0FF"
                    strokeOpacity="0.18"
                    strokeWidth="1"
                  />
                </g>
              </svg>

              {/* Compact Floating Specimen Image */}
              <Link
                to={activeService.to}
                aria-label={`Explore ${activeService.title}`}
                className="core-stage-float group relative z-10 block w-full max-w-[260px] overflow-hidden rounded-[12px] border border-[#03AFF7]/50 bg-[#102A40] p-1.5 shadow-[0_24px_48px_-18px_rgba(0,0,0,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[#102A40]">
                  {!failedImages[activeService.number] ? (
                    <img
                      ref={stageImageRef}
                      src={activeService.image}
                      alt={activeService.alt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(activeService.number)}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[linear-gradient(135deg,#102A40,#008FCB)] p-4 text-center text-white">
                      <Droplets size={24} className="text-[#03AFF7]" aria-hidden="true" />
                      <span className="text-xs font-bold">{activeService.title}</span>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102A40]/70 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute inset-x-3 bottom-2.5 flex items-center justify-between text-[11px] font-semibold text-white">
                    <span>{activeService.depthLabel}</span>
                    <span className="font-mono tabular-nums text-[#8CE0FF]">
                      {activeService.number} / 04
                    </span>
                  </div>
                </div>
              </Link>

              {/* Stage Selector Dots & Active Label */}
              <div className="relative z-10 mt-6 flex w-full items-center justify-between border-t border-white/10 pt-4">
                <div className="min-w-0">
                  <span className="block truncate font-heading text-sm font-extrabold text-white">
                    {activeService.title}
                  </span>
                  <span className="text-xs text-[#8CE0FF]/80">
                    {activeService.discipline}
                  </span>
                </div>

                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Select core service preview"
                >
                  {CORE_SERVICES.map((srv, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={srv.number}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-label={`Preview ${srv.title}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] ${
                          selected
                            ? "w-6 bg-[#03AFF7]"
                            : "w-2 bg-white/30 hover:bg-white/60"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
