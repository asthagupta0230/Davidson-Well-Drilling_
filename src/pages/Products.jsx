import { Seo, PageHero, Section, SectionHead, Eyebrow, Button, ArrowLink, CtaBand, AsideCard } from "../components/Primitives.jsx";
import { Contours } from "../components/Art.jsx";
import { ArrowUpRight, Check, Phone } from "../components/Icons.jsx";
import { Link } from "../lib/router.jsx";
import { company } from "../data/site.js";

export default function Products() {
  return (
    <>
      <Seo
        title="Pumps & Well Equipment | Davidson Well Drilling"
        description="Submersible pumps and pump equipment Davidson sells and services. What is listed, what is confirmed by phone, and how to ask about availability for your well."
      />
      <PageHero
        eyebrow="Products"
        title={
          <>
            Pumps and equipment, <em className="italic text-brand">without a catalog of maybes.</em>
          </>
        }
        lead="What Davidson sells and services is simple to state. Exact models, availability and fit depend on your well, so they are confirmed in conversation rather than listed here as if they were always in stock."
        aside={
          <AsideCard
            label="Currently listed"
            items={["Submersible pumps", "Pump sales", "Pump service", "Equipment for well systems"]}
            footer={<ArrowLink href={company.phoneHref}>Check availability</ArrowLink>}
          />
        }
      />

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <Eyebrow>Pumps</Eyebrow>
            <h2 className="mt-4 max-w-lg text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.03] text-ink">
              Submersible pumps for well systems.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-ink/70">
              A submersible pump sits below the water line and pushes water up to the system. It has to suit the well’s
              depth, the water level, the demand it serves and the equipment it works with.
            </p>
            <p className="mt-4 max-w-lg text-base leading-7 text-ink/70">
              Davidson’s published information names Franklin Electric submersible pumps. Call to confirm which models are
              currently available and what is appropriate for your system — this page does not promise a specific model.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button href={company.phoneHref}>
                <Phone size={16} />
                Ask about a pump
              </Button>
              <ArrowLink to="/services/pumps">Pump service details</ArrowLink>
            </div>
          </div>

          <figure>
            <div className="overflow-hidden rounded-lg bg-paper">
              <img
                src="/images/system-controls.jpg"
                alt="A pressure tank, pump controller and pressure switch mounted against a block wall inside a pump house."
                className="h-[280px] w-full object-cover object-[50%_55%] sm:h-[340px]"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 flex items-start gap-3 text-xs leading-5 text-ink/70">
              <span className="mt-2 h-px w-5 shrink-0 bg-brand" aria-hidden="true" />
              Well system controls and pressure equipment. Illustrative image.
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="Equipment"
          title="What sits around the pump."
          lead="A pump is one part of a system. The equipment around it has to be matched to the well and to the way water is used."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Submersible pumps",
              copy: "The pump itself, selected for the well and the demand. Ask what fits your system.",
              tag: "Sales & service",
            },
            {
              title: "System equipment",
              copy: "Pumps work with controls, pressure equipment and piping. What is supplied depends on the project; ask what Davidson provides.",
              tag: "Confirmed with the team",
            },
            {
              title: "Service & replacement",
              copy: "If the pump or equipment has failed, the first step is describing the symptoms. Service scope is explained before work is scheduled.",
              tag: "By conversation",
            },
          ].map((item) => (
            <div key={item.title} className="flex flex-col rounded-lg border border-line bg-paper p-6">
              <span className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink">{item.tag}</span>
              <h3 className="mt-4 font-display text-xl leading-snug text-ink">{item.title}</h3>
              <p className="mt-2 text-[0.875rem] leading-6 text-ink/70">{item.copy}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 rounded-lg bg-ink p-6 text-paper sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-brand-bright">A plain answer</p>
            <h3 className="mt-3 font-display text-2xl leading-snug text-paper sm:text-[1.75rem]">
              This page doesn’t list every model or price.
            </h3>
            <p className="mt-2 max-w-xl text-[0.875rem] leading-7 text-paper/70">
              Availability changes, and the right equipment depends on the well. Tell us what the system is doing and
              what you already have, and Davidson can confirm what is sold, supported and currently available.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <Button to="/contact" variant="light" size="sm">
              Ask about availability
              <ArrowUpRight size={14} />
            </Button>
            <a href={company.phoneHref} className="inline-flex min-h-11 items-center gap-2 text-sm text-paper/75">
              <Phone size={15} className="text-brand-bright" />
              {company.phone}
            </a>
          </div>
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>Buying with confidence</Eyebrow>
            <h2 className="mt-4 max-w-sm text-[clamp(2rem,3.8vw,2.9rem)] leading-[1.04] text-ink">
              Three things to confirm before you buy.
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3">
            {[
              ["Fit", "The pump suits the well and the system it connects to."],
              ["Availability", "The model is currently sold and supported by Davidson."],
              ["Scope", "What installation or service is included, and what is not."],
            ].map(([title, copy], index) => (
              <li key={title}>
                <div className="flex items-center gap-2.5 text-ink/70">
                  <Check size={15} className="text-brand" />
                  <span className="rule-num text-[0.625rem]">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-3 font-display text-lg text-ink">{title}</h3>
                <p className="mt-1 text-[0.8125rem] leading-6 text-ink/70">{copy}</p>
              </li>
            ))}
          </ul>
        </div>
        <Contours className="pointer-events-none absolute -right-24 top-10 h-72 w-96 text-brand/10" />
      </Section>

      <Section tone="paper">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[0.9375rem] leading-7 text-ink/70">
            Unfamiliar with the equipment on your well?{" "}
            <Link to="/services/pumps" className="font-medium text-ink underline decoration-line underline-offset-4 hover:text-ink hover:decoration-brand">
              Start with the pump service page
            </Link>{" "}
            — it explains what to have ready when you call.
          </p>
          <Button to="/contact" variant="outline">
            Request an Estimate
            <ArrowUpRight size={15} />
          </Button>
        </div>
      </Section>

      <CtaBand
        eyebrow="Products"
        title="Ask before you buy."
        lead="Tell us what the system is doing and what equipment is already there. We’ll confirm what’s available and what fits."
      />
    </>
  );
}
