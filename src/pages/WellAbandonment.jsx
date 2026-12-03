import { Seo, PageHero, Section, SectionHead, Eyebrow, Button, ArrowLink, FaqList, CtaBand, AsideCard } from "../components/Primitives.jsx";
import { StrataRule } from "../components/Art.jsx";
import { ArrowUpRight, Phone } from "../components/Icons.jsx";
import { company } from "../data/site.js";

const situations = [
  "A replacement well is in service and the old one is no longer used.",
  "A property is changing hands, changing use, or being prepared for construction.",
  "An older well has been found during site work and is not part of the current system.",
  "A well is no longer reachable, serviceable or connected to the building.",
];

const steps = [
  {
    title: "Describe the well and the property",
    copy: "Where it is, when it was drilled if you know, what equipment is in it, and why it is no longer in use. Records help, but a clear description is a fine place to start.",
  },
  {
    title: "Confirm what applies",
    copy: "Requirements vary by state and county, and by the well itself. Davidson will identify what information is needed and who is responsible for each part of the process.",
  },
  {
    title: "Schedule the closure",
    copy: "The work and the sequence are explained before anything is booked, including access for equipment and what happens to the well records afterwards.",
  },
];

const checklist = [
  "The well’s location on the property",
  "When it was drilled, if known",
  "Depth, casing or pump details you have",
  "Why the well is no longer in use",
  "What is planned for the property",
  "Access for equipment and vehicles",
  "Any state or county paperwork you have received",
];

const faqs = [
  {
    question: "How do I know whether a well needs to be abandoned?",
    answer:
      "If a well is no longer used and will not be returned to service — for example after a replacement well is in place — abandonment is worth discussing. Requirements depend on the state, the county and the well itself, so start with a call.",
  },
  {
    question: "Can an old well simply be covered over?",
    answer:
      "That is a question for the requirements that apply to your well, not something a web page can answer. Ask Davidson what is required for the property before any work is done.",
  },
  {
    question: "Does Davidson handle the paperwork and records?",
    answer:
      "Requirements vary by state and county, and by the type of work. Ask Davidson what applies to your property and who is responsible for each part — including any records, notices or inspections — before work is scheduled.",
  },
  {
    question: "What happens to the pump and equipment in the well?",
    answer:
      "That depends on the well and the scope agreed for the closure. Ask Davidson what will be removed, what stays, and what the work involves for your specific well rather than assuming a standard process.",
  },
];

export default function WellAbandonment() {
  return (
    <>
      <Seo
        title="Well Abandonment | Davidson Well Drilling"
        description="Permanent closure of wells that are no longer in use, for properties in Northeast Georgia and Western South Carolina. How to start the conversation and what information helps."
      />
      <PageHero
        eyebrow="Well abandonment"
        title={
          <>
            A well that’s no longer used <em className="italic text-brand">still needs a decision.</em>
          </>
        }
        lead="Permanently closing an unused well is part of Davidson’s published site work. Requirements depend on the state, the county and the well itself, so the first step is describing what is there."
        aside={
          <AsideCard
            label="What’s involved"
            items={[
              "Permanent closure of an unused well",
              "Requirements confirmed for the site",
              "Coordination with the property’s plan",
              "Records discussed with the company",
            ]}
            footer={<ArrowLink to="/contact">Ask about a well</ArrowLink>}
          />
        }
      />

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
          <div>
            <Eyebrow>The situation</Eyebrow>
            <h2 className="mt-4 max-w-xl text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.03] text-ink">
              When a well stops being part of the system.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-ink/70">
              A property can end up with a well that is no longer connected to anything — after a replacement well, when
              a building changes use, or when an older well turns up during site work.
            </p>
            <p className="mt-4 max-w-xl text-base leading-7 text-ink/70">
              At that point, closing it properly becomes part of the property’s plan. What that involves is specific to
              the well and to the rules that apply where it sits.
            </p>
            <ul className="mt-8 border-t border-line">
              {situations.map((item) => (
                <li key={item} className="flex gap-3 border-b border-line py-4 text-[0.9375rem] leading-7 text-ink/70">
                  <span className="mt-3 size-1 shrink-0 rounded-full bg-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg bg-ink p-7 text-paper sm:p-9">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-brand-bright">
              What this page can’t tell you
            </p>
            <h3 className="mt-4 font-display text-2xl leading-snug text-paper sm:text-[1.75rem]">
              The answer depends on the well and where it is.
            </h3>
            <p className="mt-4 text-[0.875rem] leading-7 text-paper/70">
              Closure requirements, the method used, what equipment is removed and what records are needed all vary. So
              does who is responsible for each part of the process.
            </p>
            <p className="mt-4 text-[0.875rem] leading-7 text-paper/70">
              Those details come from a conversation about your property — not from a general page.
            </p>
            <div className="mt-7 border-t border-line/40 pt-5">
              <a href={company.phoneHref} className="inline-flex min-h-11 items-center gap-2.5 font-display text-xl text-paper">
                <Phone size={17} className="text-brand-bright" />
                {company.phone}
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="sand">
        <SectionHead
          eyebrow="How it’s approached"
          title="Three steps, before the work is scheduled."
          lead="The point of the sequence is to understand the well and the requirements that apply to it — not to assume a standard closure."
        />
        <ol className="mt-10 grid gap-6 border-t border-line pt-8 md:grid-cols-3 md:gap-10">
          {steps.map((step, index) => (
            <li key={step.title}>
              <p className="font-display text-4xl leading-none text-brand">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 font-display text-xl leading-snug text-ink">{step.title}</h3>
              <p className="mt-2 text-[0.875rem] leading-7 text-ink/70">{step.copy}</p>
            </li>
          ))}
        </ol>
        <StrataRule className="mt-12 h-6 w-full text-line" />
      </Section>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div>
            <Eyebrow>Before you call</Eyebrow>
            <h2 className="mt-4 max-w-md text-[clamp(2rem,3.8vw,3rem)] leading-[1.04] text-ink">
              What helps the conversation.
            </h2>
            <p className="mt-5 max-w-md text-[0.9375rem] leading-7 text-ink/70">
              None of this is required. Any of it helps Davidson understand the well before discussing the work.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button to="/contact" variant="ink">
                Ask about abandonment
                <ArrowUpRight size={16} />
              </Button>
              <ArrowLink to="/services/water-wells">Replacing the well instead?</ArrowLink>
            </div>
          </div>

          <ul className="grid gap-x-8 gap-y-0 border-t border-line sm:grid-cols-2 sm:gap-x-10">
            {checklist.map((item) => (
              <li key={item} className="flex gap-2.5 border-b border-line py-3.5 text-[0.875rem] leading-6 text-ink/70">
                <span className="mt-2.5 size-1 shrink-0 rounded-full bg-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-4 max-w-sm text-[clamp(2rem,3.8vw,3rem)] leading-[1.04] text-ink">
              Before the well is closed.
            </h2>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-7 text-ink/70">
              What the work involves, what this site will not assume, and what to ask before scheduling it.
            </p>
            <div className="mt-6">
              <ArrowLink to="/services/site-work">Trenching &amp; excavation</ArrowLink>
            </div>
          </div>
          <FaqList items={faqs} />
        </div>
      </Section>

      <CtaBand
        eyebrow="Well abandonment"
        title="Tell us about the well."
        lead="Where it is, why it is no longer used and what is planned for the property. That is enough to work out the next step."
      />
    </>
  );
}
