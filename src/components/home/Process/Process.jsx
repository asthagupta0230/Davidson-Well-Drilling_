import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { howWeWorkSteps } from "../../../data/services.js";
import { homeMedia } from "../../../data/homeMedia.js";

const STEP_LABELS = ["Site & goals", "Scope & method", "Field execution"];

const STEP_POINTS = [
  ["Property location and access", "Water or geothermal objective"],
  ["Right service for ground conditions", "Clear estimate before work begins"],
  ["Drilling and downhole installation", "Wellhead and system commissioning"],
];

const MACHINERY = [
  {
    code: "M-01",
    title: "Rig & tooling",
    note: "Drilling equipment staged for site access.",
    image: homeMedia.heroRig.src,
    alt: homeMedia.heroRig.alt,
  },
  {
    code: "M-02",
    title: "Downhole systems",
    note: "Pump, drop pipe and wellhead assembly.",
    image: homeMedia.introField.src,
    alt: homeMedia.introField.alt,
  },
  {
    code: "M-03",
    title: "Ground loops",
    note: "Vertical closed-loop installation.",
    image: homeMedia.serviceGeothermal.src,
    alt: homeMedia.serviceGeothermal.alt,
  },
];

export default function Process() {
  const sectionRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-title"
      className="relative overflow-hidden bg-[#F2F8FC] py-14 text-[#102A40] sm:py-20 lg:py-24"
    >
      <div className="home-fine-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <header className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-3 text-[9px] font-extrabold tracking-[0.24em] text-[#008FCB] uppercase sm:text-[10px]">
              <span className="h-px w-7 bg-[#03AFF7]" />
              03 — Field method
            </span>
            <h2
              id="process-title"
              className="mt-4 max-w-[820px] font-heading text-[clamp(2.2rem,4.6vw,4.1rem)] leading-[0.94] font-extrabold tracking-[-0.06em] text-[#102A40]"
            >
              A clear path from
              <br />
              first call to{" "}
              <span className="font-display font-semibold tracking-[-0.045em] text-[#008FCB] italic">
                commissioning.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:justify-self-end">
            <p className="max-w-[320px] text-sm leading-[1.75] text-[#142B3D]/70">
              No guesswork between the estimate and the rig. Three steps, one
              crew, direct answers.
            </p>
            <Link
              to="/request-estimate"
              className="group mt-4 inline-flex items-center gap-2 border-b border-[#03AFF7] pb-1 text-[10px] font-extrabold tracking-[0.18em] text-[#008FCB] uppercase transition-colors hover:border-[#102A40] hover:text-[#102A40]"
            >
              Start a project
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </header>

        <div className="mt-9 grid grid-cols-1 gap-3 sm:mt-10 lg:grid-cols-3 lg:items-start lg:gap-4">
          {howWeWorkSteps.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <button
                key={step.number}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveStep(index)}
                onMouseEnter={() => setActiveStep(index)}
                className={`group relative overflow-hidden border p-5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] sm:p-6 ${
                  index === 1 ? "lg:mt-7" : ""
                } ${index === 2 ? "lg:mt-14" : ""} ${
                  isActive
                    ? "border-transparent bg-[#102A40] text-white shadow-[0_24px_50px_-24px_rgba(16,42,64,.55)]"
                    : "border-[#102A40]/12 bg-white/85 text-[#102A40] hover:border-[#03AFF7]/50 hover:bg-white"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 h-px w-full transition-colors ${
                    isActive ? "bg-[#03AFF7]" : "bg-transparent"
                  }`}
                />

                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`font-heading text-[2.9rem] leading-none font-extrabold tracking-[-0.07em] tabular-nums sm:text-[3.4rem] ${
                      isActive ? "text-[#03AFF7]" : "text-[#102A40]/15"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`mt-1 text-[8px] font-extrabold tracking-[0.18em] uppercase ${
                      isActive ? "text-[#8CE0FF]" : "text-[#142B3D]/40"
                    }`}
                  >
                    {STEP_LABELS[index]}
                  </span>
                </div>

                <h3
                  className={`mt-5 font-heading text-lg leading-tight font-extrabold tracking-[-0.03em] sm:text-xl ${
                    isActive ? "text-white" : "text-[#102A40]"
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`mt-2 text-xs leading-[1.7] sm:text-[13px] ${
                    isActive ? "text-white/65" : "text-[#142B3D]/65"
                  }`}
                >
                  {step.description}
                </p>

                <div
                  className={`grid transition-all duration-500 ease-out ${
                    isActive
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <ul className="mt-4 space-y-2 border-t border-white/15 pt-4">
                      {STEP_POINTS[index].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-[11px] leading-snug text-white/70"
                        >
                          <Check
                            size={13}
                            className="mt-0.5 shrink-0 text-[#03AFF7]"
                            aria-hidden="true"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <span
                  className={`mt-5 flex items-center justify-between border-t pt-3 text-[8px] font-extrabold tracking-[0.18em] uppercase ${
                    isActive
                      ? "border-white/15 text-[#8CE0FF]"
                      : "border-[#102A40]/10 text-[#142B3D]/35"
                  }`}
                >
                  Step {step.number} / 03
                  <span className="font-mono">{isActive ? "Active" : "View"}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Machinery strip */}
        <div className="mt-10 sm:mt-12">
          <div className="flex items-end justify-between gap-4 border-b border-[#102A40]/12 pb-3">
            <span className="text-[9px] font-extrabold tracking-[0.2em] text-[#008FCB] uppercase">
              Equipment &amp; field tooling
            </span>
            <span className="hidden font-mono text-[9px] font-bold tracking-[0.12em] text-[#142B3D]/40 uppercase sm:block">
              Rig · Downhole · Loops
            </span>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {MACHINERY.map((item) => (
              <figure
                key={item.code}
                className="group relative overflow-hidden rounded-[4px] bg-[#102A40]"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(16,42,64,.92)_0%,rgba(16,42,64,.2)_46%,transparent_70%)]" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4">
                  <span className="font-mono text-[8px] font-bold tracking-[0.16em] text-[#8CE0FF]">
                    {item.code}
                  </span>
                  <p className="mt-1 font-heading text-sm font-extrabold tracking-[-0.02em] text-white sm:text-[15px]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-relaxed text-white/55">
                    {item.note}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
