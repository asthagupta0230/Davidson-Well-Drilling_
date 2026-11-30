import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";
import Navbar from "../../common/Navbar.jsx";
import { companyInfo } from "../../../data/navigation.js";
import { homeMedia } from "../../../data/homeMedia.js";
import { useGsapContext } from "../../../animations/pageAnimations.js";

const BUBBLES = [
  { left: "4%", size: 12, dur: 21, delay: 0, sway: 22 },
  { left: "11%", size: 20, dur: 17, delay: 3.4, sway: -18 },
  { left: "17%", size: 7, dur: 25, delay: 7.2, sway: 28 },
  { left: "24%", size: 15, dur: 19, delay: 1.6, sway: -24 },
  { left: "31%", size: 9, dur: 26, delay: 9.5, sway: 16 },
  { left: "38%", size: 24, dur: 16, delay: 5.1, sway: -22 },
  { left: "46%", size: 10, dur: 22, delay: 11.8, sway: 26 },
  { left: "58%", size: 16, dur: 18, delay: 2.2, sway: -16 },
  { left: "68%", size: 8, dur: 27, delay: 8.4, sway: 22 },
  { left: "79%", size: 22, dur: 15, delay: 6.3, sway: -26 },
  { left: "88%", size: 11, dur: 23, delay: 10.7, sway: 18 },
  { left: "95%", size: 9, dur: 25, delay: 4.2, sway: -20 },
];

const PROOF = [
  { value: "1973", label: "Founded" },
  { value: "02", label: "States" },
  { value: "04", label: "Core services" },
];

function WaterAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div className="hero-water-glow" />
      <div className="hero-water-sheen" />
      <div className="hero-caustics" />

      {[
        {
          className: "hero-water-wave hero-water-wave--back",
          fill: "rgba(0,143,203,0.20)",
          stroke: "rgba(140,224,255,0.30)",
        },
        {
          className: "hero-water-wave hero-water-wave--mid",
          fill: "rgba(3,175,247,0.12)",
          stroke: "rgba(140,224,255,0.45)",
        },
        {
          className: "hero-water-wave hero-water-wave--front",
          fill: "rgba(7,26,40,0.88)",
          stroke: "rgba(3,175,247,0.55)",
        },
      ].map((band) => (
        <svg
          key={band.className}
          viewBox="0 0 2400 380"
          preserveAspectRatio="none"
          aria-hidden="true"
          className={band.className}
        >
          <path
            fill={band.fill}
            d="M0,196 C 200,104 400,280 600,192 C 800,106 1000,282 1200,196 C 1400,104 1600,280 1800,192 C 2000,106 2200,282 2400,196 L2400,380 L0,380 Z"
          />
          <path
            fill="none"
            stroke={band.stroke}
            strokeWidth="1.6"
            d="M0,196 C 200,104 400,280 600,192 C 800,106 1000,282 1200,196 C 1400,104 1600,280 1800,192 C 2000,106 2200,282 2400,196"
          />
        </svg>
      ))}

      {BUBBLES.map((bubble, index) => (
        <span
          key={index}
          className="hero-bubble"
          style={{
            left: bubble.left,
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            "--dur": `${bubble.dur}s`,
            "--delay": `${bubble.delay}s`,
            "--sway": `${bubble.sway}px`,
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(scope.querySelectorAll(".hero-line"), {
      yPercent: 112,
      duration: 1.05,
      stagger: 0.09,
      ease: "power4.out",
      delay: 0.1,
    });

    gsap.from(scope.querySelectorAll(".hero-fade"), {
      opacity: 0,
      y: 18,
      duration: 0.8,
      stagger: 0.08,
      ease: "power3.out",
      delay: 0.45,
    });

    gsap.from(scope.querySelectorAll(".hero-visual"), {
      opacity: 0,
      scale: 1.06,
      duration: 1.4,
      ease: "power2.out",
    });
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate flex min-h-[calc(100svh-72px)] flex-col overflow-hidden bg-[#0A2233] text-white lg:min-h-[88vh]"
    >
      {/* Field photograph — the hero's primary visual */}
      <div className="hero-visual pointer-events-none absolute inset-0 z-0">
        <img
          src={homeMedia.heroRig.src}
          alt={homeMedia.heroRig.alt}
          fetchpriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[48%_center] lg:object-[72%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,34,51,.92)_0%,rgba(10,34,51,.66)_40%,rgba(10,34,51,.94)_100%)] lg:bg-[linear-gradient(96deg,#0A2233_0%,rgba(10,34,51,.97)_27%,rgba(10,34,51,.76)_47%,rgba(10,34,51,.22)_72%,rgba(10,34,51,.44)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 hidden h-40 bg-[linear-gradient(0deg,#071A28_0%,rgba(7,26,40,.55)_45%,transparent_100%)] lg:block" />
        <div className="home-blueprint-grid absolute inset-0 opacity-[0.07]" />
      </div>

      <WaterAtmosphere />

      <div className="relative z-40">
        <Navbar variant="hero" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="hero-fade inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 self-start rounded-full border border-white/15 bg-[#0A2233]/40 px-3 py-1.5 text-[9px] font-extrabold tracking-[0.2em] text-white/60 uppercase backdrop-blur-md">
          <span className="relative flex size-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#03AFF7] opacity-60 motion-reduce:animate-none" />
            <span className="relative size-1.5 rounded-full bg-[#03AFF7]" />
          </span>
          <span className="text-white/85">Davidson Well Drilling</span>
          <span aria-hidden="true" className="h-3 w-px bg-white/20" />
          <span>Est. 1973</span>
          <span aria-hidden="true" className="hidden h-3 w-px bg-white/20 sm:block" />
          <span className="hidden sm:inline">NE Georgia · Upstate SC</span>
        </div>

        <h1 className="mt-7 max-w-[720px] font-heading text-[clamp(2.35rem,4.4vw,3.95rem)] leading-[0.98] font-extrabold tracking-[-0.055em] text-white sm:mt-8">
          <span className="-mb-[0.06em] block overflow-hidden pt-[0.02em] pb-[0.1em]">
            <span className="hero-line block">Water from the ground.</span>
          </span>
          <span className="-mb-[0.08em] block overflow-hidden pt-[0.02em] pb-[0.12em]">
            <span className="hero-line block font-display font-semibold tracking-[-0.045em] text-[#8CE0FF] italic drop-shadow-[0_0_36px_rgba(3,175,247,0.28)]">
              Heat from the earth.
            </span>
          </span>
        </h1>

        <p className="hero-fade mt-6 max-w-[520px] text-[15px] leading-[1.7] text-white/75 sm:text-base">
          Well drilling, pump systems and geothermal ground loops for homes,
          farms and businesses across {companyInfo.serviceRegionSummary}.
        </p>

        <div className="hero-fade mt-8 flex flex-col gap-2.5 min-[440px]:flex-row sm:mt-9">
          <Link
            to="/request-estimate"
            className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[4px] bg-[#03AFF7] px-6 py-3.5 text-[13px] font-extrabold tracking-[0.02em] text-[#102A40] shadow-[0_16px_40px_-12px_rgba(3,175,247,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
          >
            Request an Estimate
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
          <a
            href={companyInfo.phoneHref}
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[4px] border border-white/25 bg-[#0A2233]/50 px-6 py-3.5 text-[13px] font-bold text-white backdrop-blur-md transition-colors duration-300 hover:border-[#8CE0FF] hover:text-[#8CE0FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
          >
            <Phone size={15} aria-hidden="true" className="text-[#8CE0FF]" />
            <span className="tabular-nums">{companyInfo.phoneDisplay}</span>
          </a>
        </div>

        <dl className="hero-fade mt-12 hidden max-w-[540px] grid-cols-3 gap-px border-t border-white/15 pt-4 sm:grid">
          {PROOF.map((item) => (
            <div key={item.label} className="pr-5">
              <dt className="sr-only">{item.label}</dt>
              <dd>
                <span className="block font-heading text-lg font-extrabold tracking-[-0.02em] text-white tabular-nums">
                  {item.value}
                </span>
                <span className="mt-0.5 block text-[8px] font-extrabold tracking-[0.2em] text-white/45 uppercase">
                  {item.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Photo context, kept out of the text column */}
      <div className="pointer-events-none absolute right-6 bottom-20 z-10 hidden max-w-[220px] border-l border-[#8CE0FF]/45 pl-3 lg:block">
        <span className="block font-mono text-[8px] font-bold tracking-[0.2em] text-[#8CE0FF]/85 uppercase">
          On site · Northeast Georgia
        </span>
        <span className="mt-1.5 block text-[10px] leading-relaxed text-white/60">
          A well rig set up on a wooded hillside property.
        </span>
      </div>

      {/* Service marquee */}
      <div className="relative z-10 border-t border-white/12 bg-[#081C2A]/70 backdrop-blur-sm">
        <div className="home-marquee overflow-hidden py-3">
          <div className="home-marquee-track flex w-max items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center"
              >
                {companyInfo.coreServicesList.map((service, index) => (
                  <span
                    key={`${copy}-${service}`}
                    className="flex items-center gap-5 pr-5 text-[9px] font-extrabold tracking-[0.22em] text-white/60 uppercase sm:text-[10px]"
                  >
                    <span className="font-mono text-[#03AFF7]/80 tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {service}
                    <span aria-hidden="true" className="size-1 rounded-full bg-[#03AFF7]/50" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
