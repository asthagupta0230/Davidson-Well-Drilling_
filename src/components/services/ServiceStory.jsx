import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Button from "../common/Button.jsx";
import { useGsapContext } from "../../animations/pageAnimations.js";
import { serviceNarratives } from "../../data/serviceStories.js";
import ShaderCanvas from "./ShaderCanvas.jsx";
import LoopScene from "./LoopScene.jsx";
import { FRACTURE_FRAGMENT } from "./shaders.js";

function ChapterTag({ story, light = false }) {
  return (
    <div
      className={`story-reveal inline-flex items-center gap-3 text-[10px] font-extrabold tracking-[0.26em] uppercase ${
        light ? "text-[#8CE0FF]" : "text-[#008FCB]"
      }`}
    >
      <span className="h-px w-8 bg-[#03AFF7]" />
      {story.chapter}
    </div>
  );
}

function CapabilityList({ items, light = false }) {
  return (
    <ul
      className={`story-reveal mt-7 grid gap-3 border-t pt-6 ${
        light ? "border-white/15" : "border-[#102A40]/10"
      }`}
    >
      {items.map((item, index) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-px font-mono text-[10px] font-bold tabular-nums text-[#03AFF7]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className={`text-sm leading-snug font-semibold ${
              light ? "text-white/90" : "text-[#102A40]"
            }`}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function StatRow({ stats, light = false }) {
  return (
    <div
      className={`story-reveal mt-6 grid grid-cols-3 gap-4 border-t pt-5 ${
        light ? "border-white/15" : "border-[#102A40]/10"
      }`}
    >
      {stats.map((stat) => (
        <div key={stat.label}>
          <span
            className={`block font-heading text-lg font-extrabold tracking-[-0.04em] tabular-nums sm:text-xl ${
              light ? "text-white" : "text-[#102A40]"
            }`}
          >
            {stat.value}
          </span>
          <span
            className={`mt-1 block text-[9px] leading-snug font-bold tracking-[0.1em] uppercase ${
              light ? "text-white/55" : "text-[#142B3D]/55"
            }`}
          >
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function Marquee({ words, light = false }) {
  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((word) => (
        <span key={word} className="flex items-center whitespace-nowrap">
          <span
            className={`px-6 font-heading text-[clamp(19px,2.6vw,34px)] font-extrabold tracking-[-0.03em] uppercase ${
              light ? "text-white" : "text-[#102A40]"
            }`}
          >
            {word}
          </span>
          <span className="size-1.5 rotate-45 bg-[#03AFF7]" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className={`mt-14 overflow-hidden border-y py-4 sm:py-5 ${
        light
          ? "border-white/15 bg-[#142B3D]"
          : "border-[#102A40]/10 bg-[#F2F8FC]"
      }`}
    >
      <div className="svc-marquee-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}

function TickedImage({ service, aspectClass = "aspect-[4/5]" }) {
  return (
    <figure className="story-reveal group relative overflow-hidden rounded-[6px] bg-[#102A40]">
      <div className="story-parallax will-change-transform">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          decoding="async"
          className={`w-full origin-center object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04] ${aspectClass}`}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(16,42,64,.25),transparent_35%,rgba(16,42,64,.6))]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-14 border-r border-white/25 sm:block">
        {[0, 20, 40, 60, 80].map((top) => (
          <span
            key={top}
            className="absolute left-0 h-px w-4 bg-[#8CE0FF]/70"
            style={{ top: `${top}%` }}
          />
        ))}
        <span className="absolute bottom-3 left-2 font-mono text-[8px] font-bold tracking-[0.1em] text-[#8CE0FF] [writing-mode:vertical-rl]">
          DEPTH
        </span>
      </div>
      <figcaption className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3 text-white">
        <span className="font-heading text-xs font-extrabold tracking-[0.08em] uppercase sm:text-sm">
          {service.title}
        </span>
        <span className="font-mono text-[10px] font-bold tabular-nums text-[#8CE0FF]">
          {service.number} / 05
        </span>
      </figcaption>
    </figure>
  );
}

export default function ServiceStory({ service }) {
  const sectionRef = useRef(null);
  const [pressure, setPressure] = useState(38);
  const [groundMode, setGroundMode] = useState("extract");
  const story = serviceNarratives[service.id] ?? {
    chapter: `CH. ${service.number}`,
    short: service.title,
    depth: "SUBSURFACE",
    mark: "BELOW",
    marquee: service.capabilities,
    stats: [],
  };

  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) {
      gsap.set(scope.querySelectorAll(".story-reveal"), { opacity: 1, y: 0 });
      return;
    }

    gsap.from(scope.querySelectorAll(".story-reveal"), {
      opacity: 0,
      y: 34,
      duration: 0.8,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: { trigger: scope, start: "top 78%", once: true },
    });

    const lifts = scope.querySelectorAll(".story-parallax");
    lifts.forEach((element) => {
      gsap.fromTo(
        element,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });
  });

  const psi = Math.round(1200 + pressure * 19);
  const fill = `linear-gradient(to right, #03AFF7 0%, #03AFF7 ${pressure}%, rgba(255,255,255,.16) ${pressure}%, rgba(255,255,255,.16) 100%)`;

  /* ------------------------------------------------ 01 — SURFACE */
  if (service.layoutType === "depth-split") {
    return (
      <section
        id={service.id}
        ref={sectionRef}
        className="scroll-mt-24 overflow-hidden border-b border-[#102A40]/10 bg-white py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <ChapterTag story={story} />

              <div
                aria-hidden="true"
                className="story-reveal mt-5 font-heading text-[clamp(92px,13vw,186px)] leading-[0.78] font-extrabold tracking-[-0.08em] svc-stroke-blue"
              >
                {service.number}
              </div>

              <h2 className="story-reveal mt-3 font-heading text-[clamp(38px,5vw,68px)] leading-[0.94] font-extrabold tracking-[-0.05em] text-[#102A40] [text-wrap:balance]">
                {service.title}
              </h2>

              <p className="story-reveal mt-4 max-w-[440px] text-sm font-bold text-[#008FCB]">
                {service.subtitle}
              </p>
              <p className="story-reveal mt-4 max-w-[460px] text-[15px] leading-[1.85] text-[#142B3D]/80">
                {service.description}
              </p>

              <CapabilityList items={service.capabilities} />

              <div className="story-reveal mt-8">
                <Button to="/request-estimate">Request an Estimate</Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <TickedImage service={service} aspectClass="aspect-[4/5] sm:aspect-[16/12]" />
              <StatRow stats={story.stats} />
            </div>
          </div>
        </div>
        <Marquee words={story.marquee} />
      </section>
    );
  }

  /* ------------------------------------------------ 02 — FRACTURE */
  if (service.layoutType === "overlap-editorial") {
    return (
      <section
        id={service.id}
        ref={sectionRef}
        className="relative isolate scroll-mt-24 overflow-hidden bg-[#102A40] py-16 text-white lg:py-24"
      >
        <div className="absolute inset-0 opacity-95">
          <ShaderCanvas
            fragmentShader={FRACTURE_FRAGMENT}
            intensity={pressure / 100}
            speed={0.9}
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(16,42,64,.95)_0%,rgba(16,42,64,.78)_42%,rgba(16,42,64,.2)_100%)]" />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <ChapterTag story={story} light />
              <h2 className="story-reveal mt-5 max-w-[560px] font-heading text-[clamp(40px,5.4vw,74px)] leading-[0.92] font-extrabold tracking-[-0.055em] text-white [text-wrap:balance]">
                {service.title}
              </h2>
              <p className="story-reveal mt-4 text-sm font-bold text-[#8CE0FF]">
                {service.subtitle}
              </p>
              <p className="story-reveal mt-5 max-w-[470px] text-[15px] leading-[1.85] text-white/80">
                {service.description}
              </p>
              <CapabilityList items={service.capabilities} light />
              <div className="story-reveal mt-8">
                <Button to="/request-estimate">Discuss Hydrofracturing</Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="story-reveal rounded-[10px] border border-white/18 bg-[#0C2235]/72 p-5 backdrop-blur-md sm:p-7">
                <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
                  <span className="text-[9px] font-extrabold tracking-[0.2em] text-[#8CE0FF] uppercase">
                    Fracture pressure · illustrative
                  </span>
                  <span className="grid size-2.5 place-items-center rounded-full bg-[#03AFF7] shadow-[0_0_0_5px_rgba(3,175,247,.18)]" />
                </div>

                <div className="mt-5 flex items-end justify-between gap-3">
                  <span className="font-heading text-[clamp(42px,6vw,68px)] leading-none font-extrabold tracking-[-0.05em] tabular-nums text-white">
                    {psi.toLocaleString()}
                  </span>
                  <span className="pb-1.5 font-mono text-xs font-bold tracking-[0.16em] text-[#8CE0FF]">
                    PSI
                  </span>
                </div>

                <label className="mt-5 block">
                  <span className="sr-only">Adjust illustrative fracture pressure</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={pressure}
                    onChange={(event) => setPressure(Number(event.target.value))}
                    className="svc-range"
                    style={{ "--svc-range-fill": fill }}
                    aria-valuetext={`${psi} psi, illustrative`}
                  />
                </label>

                <div className="mt-5 grid gap-3">
                  {[
                    { label: "Downhole pressure", value: `${Math.round(
                      30 + pressure * 0.62
                    )}%` },
                    { label: "Fracture reach", value: `${Math.round(
                      12 + pressure * 0.8
                    )}%` },
                  ].map((meter) => (
                    <div key={meter.label}>
                      <div className="flex items-center justify-between text-[9px] font-extrabold tracking-[0.16em] text-white/60 uppercase">
                        <span>{meter.label}</span>
                        <span className="tabular-nums text-[#8CE0FF]">
                          {meter.value}
                        </span>
                      </div>
                      <span className="mt-2 block h-[3px] w-full overflow-hidden rounded-full bg-white/15">
                        <span
                          className="block h-full rounded-full bg-[#03AFF7] transition-[width] duration-200 ease-out"
                          style={{ width: meter.value }}
                        />
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-[10px] leading-relaxed text-white/45">
                  An illustrative model of how controlled downhole pressure
                  opens existing bedrock fractures. Actual pressures depend on
                  well depth and local rock conditions.
                </p>
              </div>
            </div>
          </div>
        </div>
        <Marquee words={story.marquee} light />
      </section>
    );
  }

  /* ------------------------------------------------ 03 — THERMAL */
  if (service.layoutType === "cross-section") {
    return (
      <section
        id={service.id}
        ref={sectionRef}
        className="relative scroll-mt-24 overflow-hidden bg-[#F2F8FC] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="story-reveal relative overflow-hidden rounded-[10px] border border-[#102A40]/12 bg-[#102A40]">
                <div className="relative aspect-[4/3] w-full">
                  <LoopScene mode={groundMode} />
                  <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between text-[9px] font-extrabold tracking-[0.18em] text-[#8CE0FF] uppercase">
                    <span>Ground heat exchange</span>
                    <span className="tabular-nums">Closed loop</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 px-4 py-3">
                  <div className="flex gap-1.5" role="group" aria-label="Ground loop mode">
                    {[
                      { key: "extract", label: "Extract heat" },
                      { key: "reject", label: "Reject heat" },
                    ].map((option) => (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() => setGroundMode(option.key)}
                        aria-pressed={groundMode === option.key}
                        className={`rounded-full px-3 py-1.5 text-[10px] font-extrabold tracking-[0.1em] uppercase transition-colors ${
                          groundMode === option.key
                            ? "bg-[#03AFF7] text-[#102A40]"
                            : "border border-white/20 text-white/70 hover:border-[#03AFF7] hover:text-white"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                  <span className="font-mono text-[9px] font-bold tracking-[0.14em] text-[#8CE0FF]">
                    DRAG TO ROTATE
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ChapterTag story={story} />
              <div className="story-reveal mt-5 flex items-end gap-3">
                <span className="font-heading text-[clamp(56px,7vw,86px)] leading-none font-extrabold tracking-[-0.06em] text-[#008FCB]">
                  58°
                </span>
                <span className="pb-2 font-heading text-lg font-extrabold tracking-[0.02em] text-[#102A40]">
                  F / CONSTANT
                </span>
              </div>
              <p className="story-reveal mt-2 text-[9px] font-bold tracking-[0.16em] text-[#142B3D]/50 uppercase">
                Illustrative stable ground temperature
              </p>

              <h2 className="story-reveal mt-5 font-heading text-[clamp(32px,4vw,52px)] leading-[0.98] font-extrabold tracking-[-0.05em] text-[#102A40]">
                {service.title}
              </h2>
              <p className="story-reveal mt-3 text-sm font-bold text-[#008FCB]">
                {service.subtitle}
              </p>
              <p className="story-reveal mt-4 text-[15px] leading-[1.85] text-[#142B3D]/80">
                {service.description}
              </p>

              <CapabilityList items={service.capabilities} />

              <div className="story-reveal mt-8">
                <Button to="/request-estimate">Plan a Geothermal Loop</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ------------------------------------------------ 04 — BOREHOLE */
  if (service.layoutType === "vertical-shaft") {
    return (
      <section
        id={service.id}
        ref={sectionRef}
        className="relative scroll-mt-24 overflow-hidden bg-white py-16 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="svc-stroke-ghost pointer-events-none absolute top-1/2 left-1/2 -z-0 -translate-x-1/2 -translate-y-1/2 font-heading text-[26vw] leading-none font-extrabold tracking-[-0.08em] select-none"
        >
          {story.mark}
        </div>

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-7">
            <div className="hidden lg:col-span-1 lg:flex lg:items-end">
              <span className="svc-stroke-blue-thin story-reveal font-heading text-[clamp(52px,5.4vw,80px)] leading-none font-extrabold tracking-[-0.06em] uppercase [writing-mode:vertical-rl] rotate-180">
                Vertical
              </span>
            </div>

            <div className="lg:col-span-3">
              <ChapterTag story={story} />
              <h2 className="story-reveal mt-4 font-heading text-[clamp(34px,4.2vw,56px)] leading-[0.94] font-extrabold tracking-[-0.055em] text-[#102A40] [text-wrap:balance]">
                {service.title}
              </h2>
              <p className="story-reveal mt-4 text-sm font-bold text-[#03AFF7]">
                {service.subtitle}
              </p>
              <p className="story-reveal mt-4 text-[15px] leading-[1.85] text-[#142B3D]/80">
                {service.description}
              </p>

              <div className="story-reveal mt-7 flex items-baseline gap-2 border-t border-[#102A40]/10 pt-5">
                <span className="font-heading text-5xl font-extrabold tracking-[-0.06em] text-[#102A40]">
                  300<span className="text-[#03AFF7]">+</span>
                </span>
                <span className="text-[9px] font-extrabold tracking-[0.16em] text-[#142B3D]/60 uppercase">
                  ft illustrative
                  <br />
                  borehole depth
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <TickedImage service={service} aspectClass="aspect-[4/5]" />
            </div>

            <div className="flex flex-col justify-end lg:col-span-3">
              <CapabilityList items={service.capabilities} />
              <div className="story-reveal mt-7">
                <Button to="/request-estimate">Request Vertical Drilling Quote</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ------------------------------------------------ 05 — DELIVERY */
  return (
    <section
      id={service.id}
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden bg-[#102A40] py-16 text-white lg:py-24"
    >
      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(3,175,247,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(3,175,247,0.14)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="pointer-events-none absolute -right-24 -bottom-32 size-[420px] rounded-full border border-[#03AFF7]/20 shadow-[0_0_0_38px_rgba(3,175,247,.04),0_0_0_78px_rgba(3,175,247,.03)]" />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <ChapterTag story={story} light />
            <h2 className="story-reveal mt-5 max-w-[560px] font-heading text-[clamp(40px,5.2vw,72px)] leading-[0.92] font-extrabold tracking-[-0.055em] text-white [text-wrap:balance]">
              {service.title}
            </h2>
            <p className="story-reveal mt-4 text-sm font-bold text-[#8CE0FF]">
              {service.subtitle}
            </p>
            <p className="story-reveal mt-5 max-w-[470px] text-[15px] leading-[1.85] text-white/80">
              {service.description}
            </p>
            <CapabilityList items={service.capabilities} light />
            <div className="story-reveal mt-8">
              <Button to="/request-estimate" variant="white">
                Schedule Pump or Downhole Service
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="story-reveal relative border border-white/15 p-3">
              <span className="pointer-events-none absolute -top-px -left-px size-5 border-t-2 border-l-2 border-[#03AFF7]" />
              <span className="pointer-events-none absolute -top-px -right-px size-5 border-t-2 border-r-2 border-[#03AFF7]" />
              <span className="pointer-events-none absolute -bottom-px -left-px size-5 border-b-2 border-l-2 border-[#03AFF7]" />
              <span className="pointer-events-none absolute -right-px -bottom-px size-5 border-r-2 border-b-2 border-[#03AFF7]" />
              <img
                src={service.image}
                alt={service.imageAlt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="mt-3 flex items-center justify-between px-1 text-[9px] font-extrabold tracking-[0.18em] text-[#8CE0FF] uppercase">
                <span>Downhole assembly</span>
                <span className="tabular-nums">{service.number} / 05</span>
              </div>
            </div>
          </div>
        </div>

        <div className="story-reveal mt-14 grid gap-px overflow-hidden rounded-[6px] bg-white/10 sm:grid-cols-3">
          {[
            { title: "Water pumps", detail: "Submersible systems and drop pipe" },
            { title: "Downhole placement", detail: "Precision installation and assembly" },
            { title: "Pump service", detail: "Diagnostics, repair and replacement" },
          ].map((item, index) => (
            <a
              key={item.title}
              href={`#${service.id}`}
              className="group flex items-start justify-between gap-4 bg-[#102A40] p-5 transition-colors hover:bg-[#03AFF7]/12 sm:p-6"
            >
              <span>
                <span className="block text-[9px] font-extrabold tracking-[0.2em] text-[#03AFF7] uppercase">
                  0{index + 1}
                </span>
                <span className="mt-2 block font-heading text-lg font-extrabold tracking-[-0.02em] text-white">
                  {item.title}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-white/55">
                  {item.detail}
                </span>
              </span>
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="shrink-0 text-[#03AFF7] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          ))}
        </div>
      </div>
      <Marquee words={story.marquee} light />
    </section>
  );
}
