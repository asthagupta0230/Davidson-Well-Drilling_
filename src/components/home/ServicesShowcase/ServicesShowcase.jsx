import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Droplets } from "lucide-react";
import { homeMedia } from "../../../data/homeMedia.js";
import { useGsapContext } from "../../../animations/pageAnimations.js";

const SERVICES = [
  {
    number: "01",
    discipline: "Fresh water supply",
    title: "Water Well Drilling",
    summary:
      "Borehole drilling, casing, and wellhead completion planned around the property and local ground conditions.",
    spec: "Borehole & casing",
    to: "/services#water-well-drilling",
    image: homeMedia.serviceWellDrilling.src,
    alt: homeMedia.serviceWellDrilling.alt,
  },
  {
    number: "02",
    discipline: "Yield enhancement",
    title: "Hydrofracturing",
    summary:
      "Controlled downhole pressure to open natural bedrock fractures in low-producing wells.",
    spec: "Fracture stimulation",
    to: "/services#hydrofracturing",
    image: homeMedia.serviceHydrofracturing.src,
    alt: homeMedia.serviceHydrofracturing.alt,
  },
  {
    number: "03",
    discipline: "Thermal exchange",
    title: "Geothermal Loops",
    summary:
      "Vertical closed-loop drilling and downhole installation for stable subsurface heat exchange.",
    spec: "Vertical closed loop",
    to: "/services#geothermal-ground-loop-system",
    image: homeMedia.serviceGeothermal.src,
    alt: homeMedia.serviceGeothermal.alt,
  },
  {
    number: "04",
    discipline: "Submersible systems",
    title: "Pump & Downhole Service",
    summary:
      "Pump installation, drop pipe, and service work for dependable well water delivery.",
    spec: "Downhole assembly",
    to: "/services#downhole-installation",
    image: homeMedia.introField.src,
    alt: homeMedia.introField.alt,
  },
];

export default function ServicesShowcase() {
  const sectionRef = useRef(null);
  const stageImageRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failed, setFailed] = useState({});

  const active = SERVICES[activeIndex];

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  useGsapContext(
    stageImageRef,
    ({ gsap, prefersReducedMotion }) => {
      if (prefersReducedMotion || !stageImageRef.current) return;

      gsap.fromTo(
        stageImageRef.current,
        { opacity: 0.25, scale: 1.06 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    },
    [activeIndex]
  );

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden bg-[#102A40] py-14 text-white sm:py-20 lg:py-24"
      aria-labelledby="capabilities-title"
    >
      <div className="home-blueprint-grid pointer-events-none absolute inset-0 opacity-[0.14]" />
      <div className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full border border-[#03AFF7]/15" />
      <div className="pointer-events-none absolute -top-24 -right-24 size-[340px] rounded-full border border-[#03AFF7]/10" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <header className="grid gap-6 border-b border-white/15 pb-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-3 text-[9px] font-extrabold tracking-[0.24em] text-[#03AFF7] uppercase sm:text-[10px]">
              <span className="h-px w-7 bg-[#03AFF7]" />
              02 — Core capabilities
            </span>
            <h2
              id="capabilities-title"
              className="mt-4 max-w-[820px] font-heading text-[clamp(2.2rem,4.8vw,4.3rem)] leading-[0.94] font-extrabold tracking-[-0.06em] text-white"
            >
              Four disciplines.
              <br />
              One{" "}
              <span className="font-display font-semibold tracking-[-0.045em] text-[#8CE0FF] italic">
                field standard.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:justify-self-end">
            <p className="max-w-[330px] text-sm leading-[1.75] text-white/60">
              Everything below the surface — drilled, installed, and serviced by
              one regional crew.
            </p>
            <Link
              to="/services"
              className="group mt-4 inline-flex items-center gap-2 border-b border-[#03AFF7]/60 pb-1 text-[10px] font-extrabold tracking-[0.18em] text-[#8CE0FF] uppercase transition-colors hover:border-white hover:text-white"
            >
              All services
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </header>

        <div className="mt-7 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Interactive index */}
          <div className="lg:col-span-7">
            <div className="border-t border-white/15">
              {SERVICES.map((service, index) => {
                const isActive = index === activeIndex;
                return (
                  <Link
                    key={service.number}
                    to={service.to}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    aria-current={isActive ? "true" : undefined}
                    className={`group relative block border-b border-white/15 py-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] sm:py-5 ${
                      isActive ? "text-white" : "text-white/60 hover:text-white"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-px bg-[#03AFF7] transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <div className="flex items-start gap-4 pl-0 sm:gap-6 sm:pl-5">
                      <span
                        className={`mt-1 font-mono text-[10px] font-bold tabular-nums transition-colors sm:text-xs ${
                          isActive ? "text-[#03AFF7]" : "text-white/35"
                        }`}
                      >
                        {service.number}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h3
                            className={`font-heading text-[clamp(1.35rem,2.4vw,2rem)] leading-none font-extrabold tracking-[-0.04em] transition-transform duration-300 ${
                              isActive ? "translate-x-1 text-white" : ""
                            }`}
                          >
                            {service.title}
                          </h3>
                          <span className="text-[8px] font-extrabold tracking-[0.18em] text-white/40 uppercase sm:text-[9px]">
                            {service.discipline}
                          </span>
                        </div>

                        <div
                          className={`grid transition-all duration-500 ease-out ${
                            isActive
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="mt-2 max-w-[420px] text-xs leading-relaxed text-white/55 sm:text-[13px]">
                              {service.summary}
                            </p>
                          </div>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border transition-colors sm:size-9 ${
                          isActive
                            ? "border-[#03AFF7] bg-[#03AFF7] text-[#102A40]"
                            : "border-white/20 text-white/50 group-hover:border-[#03AFF7]/60 group-hover:text-[#8CE0FF]"
                        }`}
                      >
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="mt-5 flex items-center gap-2" role="tablist" aria-label="Select a capability preview">
              {SERVICES.map((service, index) => (
                <button
                  key={service.number}
                  type="button"
                  role="tab"
                  aria-selected={index === activeIndex}
                  aria-label={`Preview ${service.title}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-[3px] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7] ${
                    index === activeIndex
                      ? "w-10 bg-[#03AFF7]"
                      : "w-4 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
              <span className="ml-auto font-mono text-[9px] tracking-[0.12em] text-white/35 tabular-nums">
                {active.number} / 04
              </span>
            </div>
          </div>

          {/* Stage */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="pointer-events-none absolute -top-5 -left-4 z-10 hidden font-heading text-[7rem] leading-none font-extrabold tracking-[-0.08em] text-transparent [-webkit-text-stroke:1px_rgba(3,175,247,0.28)] sm:block">
                {active.number}
              </div>

              <Link
                to={active.to}
                aria-label={`Explore ${active.title}`}
                className="group relative block overflow-hidden rounded-[4px] border border-white/15 bg-[#142B3D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  {!failed[active.number] ? (
                    <img
                      ref={stageImageRef}
                      src={active.image}
                      alt={active.alt}
                      decoding="async"
                      onError={() =>
                        setFailed((prev) => ({ ...prev, [active.number]: true }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center bg-[linear-gradient(135deg,#142B3D,#008FCB)]">
                      <Droplets size={30} className="text-[#03AFF7]" aria-hidden="true" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(16,42,64,.9)_0%,transparent_50%)]" />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                    <div>
                      <span className="text-[8px] font-extrabold tracking-[0.2em] text-[#8CE0FF] uppercase">
                        {active.spec}
                      </span>
                      <p className="mt-1 font-heading text-lg leading-tight font-extrabold tracking-[-0.03em] text-white">
                        {active.title}
                      </p>
                    </div>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#03AFF7] text-[#102A40]">
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#0C2233]/70 text-center">
                  {["Drill", "Install", "Service"].map((step) => (
                    <span
                      key={step}
                      className="px-2 py-2.5 text-[8px] font-extrabold tracking-[0.18em] text-white/45 uppercase"
                    >
                      {step}
                    </span>
                  ))}
                </div>
              </Link>

              <p className="mt-3 flex items-center gap-2 text-[9px] font-bold tracking-[0.14em] text-white/35 uppercase">
                <span className="size-1 rounded-full bg-[#03AFF7]" />
                Regional field work · {active.discipline}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
