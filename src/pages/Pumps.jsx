import { Seo, PageHero, Section, SectionHead, Eyebrow, Button, ArrowLink, FaqList, CtaBand, AsideCard } from "../components/Primitives.jsx";
import { ArrowUpRight, Droplet, Phone } from "../components/Icons.jsx";
import { company } from "../data/site.js";

const symptoms = [
  {
    title: "No water at all",
    copy: "The tap runs dry and the system doesn’t recover. Could be the pump, the pressure equipment, or the water level.",
  },
  {
    title: "Low or uneven pressure",
    copy: "Pressure that fades in the shower or changes through the day is worth describing in detail when you call.",
  },
  {
    title: "Starting and stopping",
    copy: "A pump that cycles on and off, or runs longer than it used to, is telling you something about the system.",
  },
  {
    title: "Breakers or noise",
    copy: "A tripped breaker or an unfamiliar sound from the pump or tank is a reason to stop and have it looked at.",
  },
];

const faqs = [
  {
    question: "Does Davidson sell pumps?",
    answer:
      "Yes. Pump sales and pump service are listed services. Davidson’s published information names Franklin Electric submersible pumps. Call to confirm current models, availability and what is right for your well — this page does not promise a specific model.",
  },
  {
    question: "Can a pump be replaced without drilling a new well?",
    answer:
      "Often the pump is the part that needs attention, not the well. That said, what is involved depends on the well, the existing equipment and access. Ask Davidson to explain the options for your system.",
  },
  {
    question: "Will you work on a system another company installed?",
    answer:
      "Call and describe the system and the problem. Davidson can tell you whether it is work the team can take on and what information would help.",
  },
  {
    question: "What does a pump or service visit cost?",
    answer:
      "This site does not quote prices or visit charges. Ask when you call, so the cost of any visit or service is clear before it is scheduled.",
  },
];

export default function Pumps() {
  return (
    <>
      <Seo
        title="Pump Sales & Pump Service | Davidson Well Drilling"
        description="Submersible pump sales and pump service for well systems in Northeast Georgia and Western South Carolina. Common symptoms, what to have ready, and how to reach Davidson."
      />
      <PageHero
        eyebrow="Pumps & pump service"
        title={
          <>
            When the water stops, <em className="italic text-brand">start with the system.</em>
          </>
        }
        lead="Pump sales and pump service for well systems — submersible pumps, the equipment around them, and a conversation about what your system is doing."
        aside={
          <AsideCard
            label="What we can help with"
            items={["Pump sales", "Pump service", "Submersible pump equipment", "Well system questions"]}
            footer={<ArrowLink href={company.phoneHref}>Call {company.phone}</ArrowLink>}
          />
        }
      />

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <div>
            <Eyebrow>The situation</Eyebrow>
            <h2 className="mt-4 max-w-lg text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.03] text-ink">
              A pump problem rarely announces itself clearly.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-ink/70">
              One day the pressure is fine. The next, the shower loses power, the pump runs at odd hours, or the water
              simply stops. These symptoms can come from the pump, the controls, the pressure equipment or the well
              itself — which is why the first step is describing what you’re seeing.
            </p>
            <p className="mt-4 max-w-lg text-base leading-7 text-ink/70">
              Davidson sells and services pumps for well systems. Call with the details and the team can tell you what
              information is needed and what the next step looks like.
            </p>
            <div className="mt-7">
              <Button to="/contact" variant="ink">
                Ask about pump service
                <ArrowUpRight size={16} />
              </Button>
            </div>
            <p className="mt-6 max-w-md border-l-2 border-brand pl-4 text-[0.8125rem] leading-6 text-ink/70">
              Symptoms overlap. This page is a starting point for the conversation, not a diagnosis.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {symptoms.map((symptom, index) => (
              <div key={symptom.title} className="rounded-lg border border-line bg-paper p-5">
                <div className="flex items-center justify-between">
                  <span className="grid size-8 place-items-center rounded-full bg-brand/10 text-brand">
                    <Droplet size={15} />
                  </span>
                  <span className="rule-num text-[0.625rem] text-ink/70">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-4 font-display text-lg leading-snug text-ink">{symptom.title}</h3>
                <p className="mt-1.5 text-[0.8125rem] leading-6 text-ink/70">{symptom.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <Eyebrow>What Davidson does</Eyebrow>
            <h2 className="mt-4 max-w-lg text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.04] text-ink">
              Sales and service, with the well in view.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-ink/70">
              A pump is not a standalone appliance. It has to suit the depth of the well, the water level and the demand
              it serves. Davidson’s published work includes pump sales and service alongside residential and commercial
              well systems.
            </p>
            <dl className="mt-7 border-t border-line">
              <div className="grid gap-1 border-b border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-5">
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink">Submersible pumps</dt>
                <dd className="text-[0.875rem] leading-6 text-ink/70">
                  Pumps that sit down in the well. Franklin Electric equipment is named in Davidson’s published
                  information; confirm current models and availability when you call.
                </dd>
              </div>
              <div className="grid gap-1 border-b border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-5">
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink">Service</dt>
                <dd className="text-[0.875rem] leading-6 text-ink/70">
                  Pump service for a system that has stopped, slowed down or needs attention. The scope is explained
                  before work is scheduled.
                </dd>
              </div>
              <div className="grid gap-1 border-b border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-5">
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink">The system around it</dt>
                <dd className="text-[0.875rem] leading-6 text-ink/70">
                  Pressure equipment, controls, piping and the line to the building all affect how a pump performs. Ask
                  what is being considered for your system.
                </dd>
              </div>
            </dl>
          </div>

          <figure>
            <div className="overflow-hidden rounded-lg bg-paper">
              <img
                src="/images/pump-equipment.jpg"
                alt="A submersible pump on a pallet beside a pressure tank and control box, with a service truck behind."
                className="h-[280px] w-full object-cover object-[50%_58%] sm:h-[340px]"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 flex items-start gap-3 text-xs leading-5 text-ink/70">
              <span className="mt-2 h-px w-5 shrink-0 bg-brand" aria-hidden="true" />
              The wellhead is where the service conversation usually starts. Illustrative image.
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>When you call</Eyebrow>
            <h2 className="mt-4 max-w-sm text-[clamp(2rem,3.8vw,2.9rem)] leading-[1.04] text-ink">
              The details that help.
            </h2>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-7 text-ink/70">
              You don’t need all of this. Any of it makes the first conversation more useful.
            </p>
            <a href={company.phoneHref} className="mt-6 inline-flex min-h-11 items-center gap-2 font-display text-xl text-ink">
              <Phone size={17} className="text-brand" />
              {company.phone}
            </a>
          </div>
          <ul className="grid gap-x-8 gap-y-4 border-t border-line pt-6 sm:grid-cols-2">
            {[
              "What the system serves — house, business, outbuildings",
              "When the problem started, and whether it is constant",
              "Pump age, model or any service records you have",
              "What the pressure and water flow are doing now",
              "Whether the breaker has tripped or the pump is noisy",
              "Any recent work on the well or the electrical supply",
            ].map((item) => (
              <li key={item} className="flex gap-2.5 text-[0.875rem] leading-6 text-ink/70">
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
            <h2 className="mt-4 max-w-sm text-[clamp(2rem,3.8vw,3rem)] leading-[1.04] text-ink">Pump questions, answered plainly.</h2>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-7 text-ink/70">
              What the team sells, what a visit covers, and what to ask before work is scheduled.
            </p>
          </div>
          <FaqList items={faqs} />
        </div>
      </Section>

      <CtaBand
        eyebrow="Pumps & service"
        title="Describe what the system is doing."
        lead="No water, low pressure, a pump that won’t stop cycling — tell us what you’re seeing and we’ll help work out the next step."
      />
    </>
  );
}
