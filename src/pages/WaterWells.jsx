import { Seo, PageHero, Section, SectionHead, Eyebrow, Button, ArrowLink, Reveal, FaqList, CtaBand, AsideCard } from "../components/Primitives.jsx";
import { WellDiagram } from "../components/Art.jsx";
import { ArrowUpRight, Phone } from "../components/Icons.jsx";
import { company } from "../data/site.js";

const faqs = [
  {
    question: "Do you drill both residential and commercial wells?",
    answer:
      "Yes. Residential and commercial water wells and well systems are listed services. Call with the property type and intended use so the conversation starts with the right questions.",
  },
  {
    question: "What affects how long a well project takes?",
    answer:
      "Site access, drilling conditions, equipment and any state or county requirements all affect the schedule. Ask Davidson about your property rather than relying on a general timeline — this page does not promise one.",
  },
  {
    question: "Can the well be connected to the house or building?",
    answer:
      "Well systems, trenching and excavating are all part of the published scope. Ask how the line, pump and controls will be handled for your site so the whole path from well to building is clear.",
  },
  {
    question: "Who handles permits and well records?",
    answer:
      "Requirements vary by state and county, and by the type of work. Ask Davidson what applies to your property and who is responsible for each part before work is scheduled.",
  },
];

export default function WaterWells() {
  return (
    <>
      <Seo
        title="Water Wells & Well Systems | Davidson Well Drilling"
        description="Residential and commercial water wells and well systems in Northeast Georgia and Western South Carolina. What Davidson does, what to prepare, and how to ask about a property."
      />
      <PageHero
        eyebrow="Water wells & well systems"
        title={
          <>
            A well that fits the property, <em className="italic text-brand">not just the hole.</em>
          </>
        }
        lead="Residential and commercial water wells, with the pump, controls and piping that turn a drilled well into a working water system."
        aside={
          <AsideCard
            items={[
              "Residential water wells",
              "Commercial wells and systems",
              "Pumps and system equipment",
              "Trenching and site work",
            ]}
            footer={<ArrowLink to="/contact">Ask about a property</ArrowLink>}
          />
        }
      />

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <Eyebrow>The situation</Eyebrow>
            <h2 className="mt-4 max-w-xl text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.03] text-ink">
              When the property needs a dependable supply.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-ink/70">
              A new build needs water before much else can settle. An older property may have a well that no longer fits
              the way the land is used. A business may need a system planned around demand that a house never sees.
            </p>
            <p className="mt-4 max-w-xl text-base leading-7 text-ink/70">
              The useful question is not only “how deep?” It is what the well has to supply, where it can go on the
              property, and how the water gets from the well to the point of use.
            </p>
            <div className="mt-8 grid gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <p className="font-display text-lg text-ink">New construction</p>
                <p className="mt-1.5 text-[0.875rem] leading-6 text-ink/70">
                  Plan the well alongside access, power and the building location — not after everything else is fixed.
                </p>
              </div>
              <div>
                <p className="font-display text-lg text-ink">An existing system</p>
                <p className="mt-1.5 text-[0.875rem] leading-6 text-ink/70">
                  If the well or equipment is no longer keeping up, the answer may be service, a change to the system, or
                  a different well.
                </p>
              </div>
            </div>
          </div>

          <Reveal>
            <figure>
              <div className="overflow-hidden rounded-lg bg-paper">
                <img
                  src="/images/well-head.jpg"
                  alt="A steel wellhead and casing in grass beside a gravel drive, with coiled black pipe and a service truck in the background."
                  className="h-[280px] w-full object-cover object-[50%_58%] sm:h-[340px]"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-3 flex items-start gap-3 text-xs leading-5 text-ink/70">
                <span className="mt-2 h-px w-5 shrink-0 bg-brand" aria-hidden="true" />
                The wellhead is the visible end of a system that runs the depth of the well. Illustrative image.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="What Davidson does"
          title="A well, and the system around it."
          lead="Drilling is one part of the work. The well has to be equipped and connected so the supply is usable — and the site work around it has to be planned too."
        />
        <div className="mt-10 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <ul className="border-t border-line">
            {[
              ["Drilled water wells", "Residential and commercial wells, drilled for the property and its intended use."],
              ["Well systems", "The pump, controls and piping that make the well a working supply rather than a hole in the ground."],
              ["Pumps and equipment", "Pump sales and service, including submersible pumps for well systems."],
              ["Site work", "Trenching and excavating to bring lines and equipment together on the property."],
              ["Well abandonment", "Permanently closing a well that is no longer in use, when that is part of the project."],
            ].map(([title, copy]) => (
              <li key={title} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[11rem_1fr] sm:gap-5">
                <h3 className="font-display text-lg leading-snug text-ink">{title}</h3>
                <p className="text-[0.875rem] leading-6 text-ink/70">{copy}</p>
              </li>
            ))}
          </ul>
          <WellDiagram />
        </div>
      </Section>

      <Section tone="sand" id="commercial">
        <SectionHead
          eyebrow="Residential & commercial"
          title="Two kinds of demand."
          lead="The same ground, the same equipment, a different set of questions. Commercial work is planned around what the property actually does."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-paper p-6 sm:p-8">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.17em] text-ink/70">Residential</p>
            <h3 className="mt-4 font-display text-2xl leading-tight text-ink sm:text-3xl">For a home and the land around it.</h3>
            <p className="mt-3 text-[0.9375rem] leading-7 text-ink/70">
              A household well has to serve daily use without surprises, and fit the practical realities of the property:
              access for the rig, the building location, and where the line can run.
            </p>
            <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-[0.875rem] leading-6 text-ink/70">
              {["New construction or a property without a well", "Replacing a well that no longer fits", "A pump or system that needs attention"].map(
                (item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2.5 size-1 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="rounded-lg bg-ink p-6 text-paper sm:p-8">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.17em] text-paper/65">Commercial</p>
            <h3 className="mt-4 font-display text-2xl leading-tight text-paper sm:text-3xl">For a business, farm or larger property.</h3>
            <p className="mt-3 text-[0.9375rem] leading-7 text-paper/70">
              Commercial demand, site layout and the work around the well all carry more weight. The system has to be
              planned around the property’s operation, not a household’s routine.
            </p>
            <ul className="mt-6 space-y-2.5 border-t border-line/40 pt-5 text-[0.875rem] leading-6 text-paper/75">
              {["Water for a business or agricultural use", "Multiple buildings or points of use", "Site work coordinated with other trades"].map(
                (item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2.5 size-1 shrink-0 rounded-full bg-brand-bright" />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Eyebrow>Before you ask for an estimate</Eyebrow>
            <h2 className="mt-4 max-w-md text-[clamp(2rem,3.8vw,3rem)] leading-[1.04] text-ink">
              A little information goes a long way.
            </h2>
            <p className="mt-4 max-w-md text-[0.9375rem] leading-7 text-ink/70">
              None of this is required to start a conversation. It simply makes the first one more useful.
            </p>
            <p className="mt-6 max-w-md border-l-2 border-brand pl-4 text-[0.8125rem] leading-6 text-ink/70">
              Well depth, yield and equipment can’t be promised from a web page. They depend on the site, and are worked
              out with Davidson.
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {[
              ["Location and access", "The property address or ZIP, and how a rig would get to the site."],
              ["What the water serves", "A household, a business, livestock, multiple buildings — the demand."],
              ["What exists today", "Any existing well, pump or system, plus records or photos you have."],
              ["The wider plan", "Building location, power, other trades and your timing."],
            ].map(([title, copy], index) => (
              <li key={title} className="rounded-lg border border-line bg-paper p-5">
                <span className="rule-num text-xs text-ink">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-display text-lg leading-snug text-ink">{title}</h3>
                <p className="mt-1 text-[0.8125rem] leading-6 text-ink/70">{copy}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
          {[
            ["Talk it through", "Call or send the form with the property location and what the water needs to serve."],
            ["Get the scope straight", "Davidson explains what information is needed and what the work would involve for the site."],
            ["Review and schedule", "The estimate, timing and next steps are discussed before anything is booked."],
          ].map(([title, copy], index) => (
            <div key={title}>
              <p className="rule-num text-[0.625rem] text-ink/70">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-display text-lg leading-snug text-ink">{title}</h3>
              <p className="mt-1 text-[0.8125rem] leading-6 text-ink/70">{copy}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-4 max-w-sm text-[clamp(2rem,3.8vw,3rem)] leading-[1.04] text-ink">Before the estimate.</h2>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-7 text-ink/70">
              Still deciding whether to call? These are the questions property owners ask most often.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Button to="/contact" variant="ink" size="sm">
                Request an Estimate
                <ArrowUpRight size={15} />
              </Button>
              <a href={company.phoneHref} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink">
                <Phone size={15} className="text-brand" />
                {company.phone}
              </a>
            </div>
          </div>
          <FaqList items={faqs} />
        </div>
      </Section>

      <CtaBand
        eyebrow="Water wells & systems"
        title="Tell us about the property."
        lead="Where it is, what the water needs to serve, and anything you know about the site. That’s enough to start."
      />
    </>
  );
}
