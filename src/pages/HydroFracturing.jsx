import { Seo, PageHero, Section, SectionHead, Eyebrow, Button, ArrowLink, FaqList, CtaBand, AsideCard } from "../components/Primitives.jsx";
import { Contours, StrataRule } from "../components/Art.jsx";
import { ArrowRight, ArrowUpRight } from "../components/Icons.jsx";
import { Link } from "../lib/router.jsx";

const steps = [
  {
    title: "Discuss the well’s symptoms and history.",
    copy: "When the output dropped, what the pump is doing, and anything you know about how the well was built. Records help, but a clear description is a fine place to start.",
  },
  {
    title: "Review whether hydro-fracturing may be appropriate.",
    copy: "Suitability depends on the well, not just the symptom. Davidson will say what information is needed and whether this is worth pursuing for your property.",
  },
  {
    title: "Explain the work and next steps before proceeding.",
    copy: "What the process involves for your well, what happens afterwards, and what the alternatives are — discussed before anything is scheduled.",
  },
];

const faqs = [
  {
    question: "What is hydro-fracturing?",
    answer:
      "Hydro-fracturing is a well service Davidson lists for existing wells with low yield. The process and whether it suits a particular well depend on the well itself. Ask Davidson to explain what would be involved for yours before any work is scheduled.",
  },
  {
    question: "Will it restore my well’s output?",
    answer:
      "There is no guarantee. Hydro-fracturing is an option to evaluate, not a promised fix. Davidson can review the well’s history and symptoms with you and explain whether it may be appropriate.",
  },
  {
    question: "How do I know whether my well might qualify?",
    answer:
      "Start with the well’s history: when it was drilled, how it has performed, what changed, and what pump and system are in place. Suitability is a site-specific question, not something this page can answer.",
  },
  {
    question: "Does hydro-fracturing replace drilling a new well?",
    answer:
      "Sometimes it may be worth discussing as an alternative. In other cases a new well is the more sensible path. The first conversation is about working out which situation you are in.",
  },
  {
    question: "What happens during the work itself?",
    answer:
      "Davidson will explain the process and next steps for your property before proceeding. Details such as water use and any additives should come directly from the company for your specific well, not from a general web page.",
  },
  {
    question: "What does it cost?",
    answer:
      "This site does not quote hydro-fracturing prices. Ask Davidson when you call so the cost and scope are clear before any work is scheduled.",
  },
];

export default function HydroFracturing() {
  return (
    <>
      <Seo
        title="Hydro-Fracturing for Low-Yield Wells | Davidson Well Drilling"
        description="Hydro-fracturing is one option to discuss when an existing well is producing less water. How Davidson reviews suitability, what to expect, and how to start the conversation."
      />
      <PageHero
        eyebrow="Hydro-fracturing"
        title={
          <>
            Low water yield? <em className="italic text-brand">Start with the well you have.</em>
          </>
        }
        lead="When a well stops keeping up, drilling a new one is not the only possibility. Hydro-fracturing is a service for existing wells — worth reviewing before the next hole is planned."
        aside={
          <AsideCard
            label="Worth knowing"
            items={[
              "For existing wells with low yield",
              "Not right for every well",
              "Not a guaranteed fix",
              "Reviewed before any work is scheduled",
            ]}
            footer={<ArrowLink to="/contact">Ask about your well</ArrowLink>}
          />
        }
      />

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div>
            <Eyebrow>The situation</Eyebrow>
            <h2 className="mt-4 max-w-xl text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.03] text-ink">
              When a well works, but not well enough.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-ink/70">
              Output can drop for more than one reason. A pump may be failing, the water level may have changed, or the
              well may simply not be producing what it used to. Those possibilities lead to different answers.
            </p>
            <p className="mt-4 max-w-xl text-base leading-7 text-ink/70">
              Hydro-fracturing is one route to review. It is meant for existing wells rather than new ones, and whether it
              makes sense depends on the well itself. That is why the first step is a conversation, not a quote over the
              phone.
            </p>
            <div className="mt-8 rounded-lg border border-line bg-paper p-6">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink/70">If this sounds familiar</p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {[
                  "The well produced more water in the past",
                  "It runs low during dry spells or heavy use",
                  "The pump runs but the supply is weak",
                  "A new well has been suggested",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 text-[0.875rem] leading-6 text-ink/70">
                    <span className="mt-2.5 size-1 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-lg bg-ink p-7 text-paper sm:p-9">
            <Contours className="pointer-events-none absolute inset-0 h-full w-full text-brand-bright/15" />
            <div className="relative">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-brand-bright">A careful promise</p>
              <p className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.15] text-paper">
                “A new well may not be the only option. Ask Davidson whether hydro-fracturing could be appropriate for
                your well.”
              </p>
              <p className="mt-5 text-[0.875rem] leading-7 text-paper/65">
                No success rate is published here, because results depend on the well and the ground around it. What
                Davidson can do is review your situation and explain the options honestly — including the option of
                drilling a new well.
              </p>
              <div className="mt-7 border-t border-line/40 pt-5">
                <Button to="/services/water-wells" variant="outlineLight" size="sm">
                  New wells &amp; systems
                  <ArrowRight size={14} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="ink">
        <Contours className="pointer-events-none absolute -right-32 -top-32 h-[680px] w-[860px] text-brand-bright/15" />
        <div className="relative">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <Eyebrow light>How it’s approached</Eyebrow>
              <h2 className="mt-4 max-w-md text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1.03] text-paper">
                Three steps, before anything is scheduled.
              </h2>
              <p className="mt-5 max-w-sm text-[0.9375rem] leading-7 text-paper/65">
                The point of the sequence is to decide whether this is the right work for your well — not to talk you into
                it.
              </p>
            </div>
            <ol className="border-t border-line/40">
              {steps.map((step, index) => (
                <li key={step.title} className="grid gap-3 border-b border-line/40 py-6 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
                  <span className="rule-num text-sm text-ink-bright">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-xl leading-snug text-paper sm:text-2xl">{step.title}</h3>
                    <p className="mt-2 max-w-xl text-[0.875rem] leading-7 text-paper/70">{step.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <StrataRule className="mt-10 h-6 w-full text-paper/20" />
        </div>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="What can be decided from here"
          title="Some questions need the well."
          lead="A website can help you recognise the situation. It can’t tell you what your well will do. This is the honest split."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-paper p-6 sm:p-8">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.17em] text-ink">A conversation can cover</p>
            <ul className="mt-5 space-y-3">
              {[
                "What changed, and when you noticed it",
                "Whether pump service should be considered first",
                "What records or details would help the review",
                "How the process is explained and scheduled",
              ].map((item) => (
                <li key={item} className="flex gap-2.5 text-[0.9375rem] leading-6 text-ink/75">
                  <span className="mt-2.5 size-1 shrink-0 rounded-full bg-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-line p-6 sm:p-8">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.17em] text-ink">Only the site can answer</p>
            <ul className="mt-5 space-y-3">
              {[
                "Whether hydro-fracturing would help this well",
                "What the work involves for your property",
                "Whether a new well is the better investment",
                "What any of it will cost",
              ].map((item) => (
                <li key={item} className="flex gap-2.5 text-[0.9375rem] leading-6 text-ink/75">
                  <span className="mt-2.5 size-1 shrink-0 rounded-full bg-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 max-w-2xl text-[0.8125rem] leading-6 text-ink/70">
          If the well is the issue, this may not be the right service.{" "}
          <Link to="/services/pumps" className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-brand">
            Pump sales and service
          </Link>{" "}
          and{" "}
          <Link to="/services/water-wells" className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-brand">
            water wells and systems
          </Link>{" "}
          are covered separately.
        </p>
      </Section>

      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-4 max-w-sm text-[clamp(2rem,3.8vw,3rem)] leading-[1.04] text-ink">
              Hydro-fracturing, without the brochure.
            </h2>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-7 text-ink/70">
              What the service is, what it is not, and what to ask before agreeing to it.
            </p>
            <div className="mt-6">
              <Button to="/contact" variant="ink" size="sm">
                Talk about your well
                <ArrowUpRight size={15} />
              </Button>
            </div>
          </div>
          <FaqList items={faqs} />
        </div>
      </Section>

      <CtaBand
        eyebrow="Low-yield wells"
        title="Ask about the well before the next one."
        lead="Describe what the well is doing and when it changed. Davidson can talk through whether hydro-fracturing is worth reviewing — or whether another path makes more sense."
      />
    </>
  );
}
