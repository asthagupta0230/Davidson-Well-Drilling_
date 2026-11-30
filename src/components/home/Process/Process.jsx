import { useRef, useState } from "react";
import { Award, ArrowLeft, ArrowRight, MapPin, MessageCircle, Waves } from "lucide-react";
import { howWeWorkSteps } from "../../../data/services.js";
import { useGsapContext } from "../../../animations/pageAnimations.js";

const reasons = [
  {
    title: "Regional bedrock experience",
    detail: "Practical familiarity with Northeast Georgia and Upstate South Carolina geology.",
    Icon: MapPin,
  },
  {
    title: "Complete downhole care",
    detail: "Pumps, drop pipe, hydrofracturing, and geothermal loop sealing.",
    Icon: Waves,
  },
  {
    title: "Direct communication",
    detail: "Straightforward answers from the first estimate through completion.",
    Icon: MessageCircle,
  },
  {
    title: "Serving since 1973",
    detail: "Established experience serving communities across the region.",
    Icon: Award,
  },
];

const processSummaries = [
  "We learn about your property, location, and water or geothermal goals.",
  "We shape the scope around your site and the service you need.",
  "Our crew completes the drilling and installation with care and clear communication.",
];

const curveNodes = [
  { x: 150, y: 72 },
  { x: 450, y: 38 },
  { x: 750, y: 98 },
  { x: 1050, y: 58 },
];

export default function Process({ variant = "home" }) {
  const sectionRef = useRef(null);
  const [activeReason, setActiveReason] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const isServicesVariant = variant === "services";
  const sectionId = isServicesVariant ? "services-why-process" : "home-why-process";

  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    const wave = scope.querySelector(".why-process-wave-path");
    const revealItems = scope.querySelectorAll(".why-process-reveal");
    const trigger = {
      trigger: scope,
      start: "top 78%",
      once: true,
    };

    const timeline = gsap.timeline({ scrollTrigger: trigger });
    if (wave) {
      const length = wave.getTotalLength();
      timeline.fromTo(
        wave,
        { strokeDasharray: length, strokeDashoffset: length },
        { strokeDashoffset: 0, duration: 1.25, ease: "power2.out" },
      );
    }

    if (revealItems.length) {
      timeline.fromTo(
        revealItems,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.07, ease: "power3.out" },
        wave ? "-=0.55" : 0,
      );
    }
  });

  const changeStep = (nextStep) => {
    setActiveStep((nextStep + howWeWorkSteps.length) % howWeWorkSteps.length);
  };

  return (
    <section
      id={sectionId}
      ref={sectionRef}
      aria-labelledby={`${sectionId}-title`}
      className={`relative overflow-hidden py-14 text-[#102A40] sm:py-16 lg:py-20 ${
        isServicesVariant ? "bg-[#F2F8FC]" : "bg-white"
      }`}
    >
      <div className="pointer-events-none absolute -top-24 right-[-90px] size-[300px] rounded-full border border-[#03AFF7]/10 sm:size-[420px]" />
      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <header className="why-process-reveal grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-3 text-[10px] font-extrabold tracking-[0.2em] text-[#008FCB] uppercase sm:text-xs">
              <span className="h-px w-7 bg-[#03AFF7]" />
              Why Davidson &amp; Process
            </span>
            <h2
              id={`${sectionId}-title`}
              className="mt-4 max-w-[760px] font-heading text-[clamp(36px,5vw,64px)] font-extrabold leading-[0.98] tracking-[-0.055em] text-[#102A40] [text-wrap:balance]"
            >
              Local knowledge. <span className="text-[#008FCB]">A clear way forward.</span>
            </h2>
          </div>
          <p className="max-w-[420px] text-sm leading-[1.75] text-[#142B3D]/75 sm:text-base lg:col-span-5 lg:justify-self-end">
            From the first conversation to field work, know what happens next.
          </p>
        </header>

        <div className="relative mt-7 sm:mt-9">
          <svg
            viewBox="0 0 32 420"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 left-[25px] z-0 h-[420px] w-8 lg:hidden"
            aria-hidden="true"
          >
            <path
              d="M 16 47 C 2 80 30 120 16 153 S 2 226 16 259 S 30 330 16 365"
              fill="none"
              stroke="#03AFF7"
              strokeOpacity=".42"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="5 7"
            />
          </svg>
          <div className="relative hidden lg:block" aria-hidden="true">
            <svg
              viewBox="0 0 1200 190"
              preserveAspectRatio="none"
              className="absolute inset-x-0 top-0 h-[190px] w-full overflow-visible"
            >
              <path
                d="M 0 112 C 72 112 93 72 150 72 S 390 38 450 38 S 690 98 750 98 S 990 58 1050 58 S 1140 88 1200 88"
                fill="none"
                stroke="#03AFF7"
                strokeOpacity=".72"
                strokeWidth="3"
                strokeLinecap="round"
                className="why-process-wave-path"
              />
              {curveNodes.map((node) => (
                <g key={node.x}>
                  <path
                    d={`M ${node.x} ${node.y} V 174`}
                    stroke="#03AFF7"
                    strokeOpacity=".32"
                    strokeWidth="1.5"
                    strokeDasharray="3 6"
                  />
                  <circle cx={node.x} cy={node.y} r="8" fill="#FFFFFF" stroke="#008FCB" strokeWidth="3" />
                  <circle cx={node.x} cy={node.y} r="3" fill="#03AFF7" />
                </g>
              ))}
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-3 lg:grid-cols-4 lg:gap-4 lg:pt-[174px]">
            {reasons.map((reason, index) => {
              const Icon = reason.Icon;
              const isActive = activeReason === index;

              return (
                <button
                  key={reason.title}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveReason(index)}
                  className={`why-process-reveal group flex min-h-[94px] items-center gap-4 rounded-2xl border p-4 text-left transition duration-300 sm:p-5 ${
                    isActive
                      ? "border-[#008FCB]/35 bg-white shadow-[0_16px_45px_rgba(16,42,64,.08)]"
                      : "border-[#102A40]/8 bg-white/65 hover:-translate-y-1 hover:border-[#03AFF7]/45 hover:bg-white"
                  }`}
                >
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors ${
                      isActive ? "bg-[#008FCB] text-white" : "bg-[#F2F8FC] text-[#008FCB] group-hover:bg-[#03AFF7]/10"
                    }`}
                  >
                    <Icon size={19} strokeWidth={2} />
                  </span>
                  <span>
                    <span className="mb-1 block text-[9px] font-extrabold tracking-[0.16em] text-[#03AFF7] uppercase">
                      0{index + 1}
                    </span>
                    <span className="block font-heading text-sm font-extrabold leading-snug text-[#102A40] sm:text-[15px]">
                      {reason.title}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="why-process-reveal mt-4 flex min-h-[52px] items-center gap-3 border-l-2 border-[#03AFF7] pl-4 text-sm leading-relaxed text-[#142B3D]/75 sm:ml-1 sm:pl-5"
            aria-live="polite"
          >
            <span className="font-heading text-xs font-extrabold tracking-[0.12em] text-[#008FCB]">
              0{activeReason + 1}
            </span>
            <p>{reasons[activeReason].detail}</p>
          </div>
        </div>

        <div className="why-process-reveal mt-10 overflow-hidden rounded-[18px] bg-[#102A40] text-white shadow-[0_24px_70px_rgba(16,42,64,.13)] sm:mt-12 sm:rounded-[22px]">
          <div className="grid lg:grid-cols-12">
            <div className="relative overflow-hidden bg-[#142B3D] p-5 sm:p-7 lg:col-span-4 lg:p-8">
              <div className="pointer-events-none absolute -right-16 -bottom-24 size-64 rounded-full border border-[#03AFF7]/20 shadow-[0_0_0_28px_rgba(3,175,247,.035),0_0_0_58px_rgba(3,175,247,.025)]" />
              <span className="relative text-[10px] font-extrabold tracking-[0.2em] text-[#03AFF7] uppercase">
                How we work
              </span>
              <h3 className="relative mt-3 max-w-[340px] font-heading text-[clamp(27px,3vw,38px)] font-extrabold leading-[1.05] tracking-[-0.04em]">
                Three clear steps. No guesswork.
              </h3>
              <p className="relative mt-4 max-w-[360px] text-sm leading-[1.7] text-white/70">
                A straightforward path from understanding the site to completing the work.
              </p>
            </div>

            <div className="p-5 sm:p-7 lg:col-span-8 lg:p-8">
              <div className="relative grid grid-cols-3 gap-2 sm:gap-4" aria-label="Project process steps">
                <span className="pointer-events-none absolute top-5 right-[15%] left-[15%] z-0 h-px bg-white/20 sm:top-6" aria-hidden="true">
                  <span
                    className="block h-full bg-[#03AFF7] transition-[width] duration-500"
                    style={{ width: `${(activeStep / (howWeWorkSteps.length - 1)) * 100}%` }}
                  />
                </span>
                {howWeWorkSteps.map((step, index) => {
                  const isActive = activeStep === index;

                  return (
                    <button
                      key={step.number}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveStep(index)}
                      className="group relative z-10 flex min-w-0 flex-col items-start gap-2 text-left"
                    >
                      <span
                        className={`flex size-10 items-center justify-center rounded-full border font-heading text-xs font-extrabold transition duration-300 sm:size-12 sm:text-sm ${
                          isActive
                            ? "border-[#03AFF7] bg-[#03AFF7] text-[#102A40] shadow-[0_0_0_6px_rgba(3,175,247,.12)]"
                            : "border-white/25 bg-white/5 text-white group-hover:border-[#03AFF7] group-hover:text-[#8CE0FF]"
                        }`}
                      >
                        {step.number}
                      </span>
                      <span className={`text-[10px] font-extrabold leading-snug sm:text-xs ${isActive ? "text-white" : "text-white/55 group-hover:text-white/85"}`}>
                        {index === 0 ? "Understand" : index === 1 ? "Plan" : "Execute"}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 min-h-[145px] border-t border-white/15 pt-6 sm:mt-9 sm:pt-7" aria-live="polite">
                <span className="text-[9px] font-extrabold tracking-[0.18em] text-[#03AFF7] uppercase">
                  Step {howWeWorkSteps[activeStep].number} / 03
                </span>
                <h4 className="mt-2 font-heading text-xl font-extrabold sm:text-2xl">
                  {howWeWorkSteps[activeStep].title}
                </h4>
                <p className="mt-2 max-w-[620px] text-sm leading-[1.75] text-white/70 sm:text-[15px]">
                  {processSummaries[activeStep]}
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => changeStep(activeStep - 1)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 px-4 text-xs font-bold text-white/80 transition hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
                    aria-label="Previous process step"
                  >
                    <ArrowLeft size={15} />
                    <span className="hidden sm:inline">Previous</span>
                  </button>
                  <div className="flex gap-1.5" aria-hidden="true">
                    {howWeWorkSteps.map((step, index) => (
                      <span
                        key={step.number}
                        className={`h-1 rounded-full transition-all ${index === activeStep ? "w-8 bg-[#03AFF7]" : "w-3 bg-white/25"}`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => changeStep(activeStep + 1)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#03AFF7] px-4 text-xs font-extrabold text-[#102A40] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    aria-label="Next process step"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
