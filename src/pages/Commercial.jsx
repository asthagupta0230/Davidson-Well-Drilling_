import { Seo, PageHero, Section, Eyebrow, Button, ArrowLink, FaqList, CtaBand, AsideCard } from "../components/Primitives.jsx";
import { Contours, StrataRule } from "../components/Art.jsx";
import { ArrowUpRight, Check, Phone } from "../components/Icons.jsx";
import { company } from "../data/site.js";

const demands = [
  {
    type: "A business",
    need: "Water for staff, customers, restrooms and daily operations.",
    ask: "Peak demand, storage, and where the line enters the building.",
  },
  {
    type: "A farm or agricultural use",
    need: "Water for livestock, irrigation, wash-down or seasonal work.",
    ask: "How demand changes through the year, and power at the well.",
  },
  {
    type: "Several buildings",
    need: "One supply serving more than one structure or point of use.",
    ask: "Which buildings are served, the routes between them, and the pressure each one needs.",
  },
  {
    type: "A development or project",
    need: "A well and system planned alongside builders and other trades.",
    ask: "The site plan, the sequence, and who is responsible for each part.",
  },
];

const phases = [
  {
    title: "Start with the demand",
    copy: "What the water serves, how much is needed and when. Storage, pressure and future use belong in the same conversation.",
  },
  {
    title: "Look at the site",
    copy: "Where a well can go, how equipment reaches it, where power is available, and how lines get to the buildings.",
  },
  {
    title: "Coordinate the trades",
    copy: "Builders, electricians, HVAC contractors and other trades all touch a commercial system. Responsibilities are talked through before work starts.",
  },
  {
    title: "Scope it, then schedule",
    copy: "The work is explained and estimated for the property. The sequence is agreed before anything is booked.",
  },
];

const coordination = [
  {
    who: "The owner or builder",
    role: "The site plan, the sequence, and the decisions that affect other trades.",
  },
  {
    who: "Davidson",
    role: "The well, the pump and equipment, trenching, and the site work around them.",
  },
  {
    who: "Other contractors",
    role: "Electrical, plumbing, HVAC or the system designer, depending on the project.",
  },
  {
    who: "The property",
    role: "Access, power, water use, and what the system has to do now and later.",
  },
];

const faqs = [
  {
    question: "Do you work with builders and general contractors?",
    answer:
      "Commercial water wells and well systems are listed services, and site work is part of the published scope. Call with the project and the people involved so the sequence and responsibilities can be talked through before work is scheduled.",
  },
  {
    question: "Can one well serve several buildings?",
    answer:
      "That depends on the demand, the layout of the property and the system design. Describe the buildings, the distance between them and what the water serves, and Davidson can explain what information is needed.",
  },
  {
    question: "Who handles permits, testing and records?",
    answer:
      "Requirements vary by state and county, and by the type of work. Ask Davidson what applies to your property and who is responsible for each part — including permits, testing and any well records — before the project is scheduled.",
  },
  {
    question: "What does a commercial system cost?",
    answer:
      "This site does not quote prices. Cost depends on the well, the demand, the equipment and the site work involved. Ask Davidson for an estimate based on the property so the scope and numbers are clear before work begins.",
  },
];

export default function Commercial() {
  return (
    <>
      <Seo
        title="Commercial Water Wells & Systems | Davidson Well Drilling"
        description="Commercial water wells, well systems, pumps and site work for businesses, farms and larger properties in Northeast Georgia and Western South Carolina."
      />
      <PageHero
        eyebrow="Commercial water systems"
        title={
          <>
            Water planned around <em className="italic text-brand">the property’s work.</em>
          </>
        }
        lead="Businesses, farms and larger properties need a supply sized to what they actually do — and a system that fits the site, the buildings and the trades around it."
        aside={
          <AsideCard
            label="Commercial scope"
            items={[
              "Commercial water wells",
              "Well systems and equipment",
              "Pumps and controls",
              "Trenching and site coordination",
            ]}
            footer={<ArrowLink to="/contact">Describe your project</ArrowLink>}
          />
        }
      />

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-16">
          <div>
            <Eyebrow>The situation</Eyebrow>
            <h2 className="mt-4 max-w-lg text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.03] text-ink">
              A household system, scaled up, is not a plan.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-ink/70">
              A commercial property asks more of a well than a house does. Demand may peak at different times, run
              through more than one building, or need to keep working while the rest of the site is under construction.
            </p>
            <p className="mt-4 max-w-lg text-base leading-7 text-ink/70">
              The useful starting point is not a pump size or a depth. It is what the water has to do, how the property
              is laid out, and what else is happening on site.
            </p>
            <div className="mt-8 rounded-lg border border-line bg-paper p-6">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink/70">
                Residential work
              </p>
              <p className="mt-3 text-[0.9375rem] leading-7 text-ink/70">
                A home and the land around it have their own page, with the questions that come up before a new well or
                a system change.
              </p>
              <div className="mt-4">
                <ArrowLink to="/services/water-wells">Residential water wells</ArrowLink>
              </div>
            </div>
          </div>

          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink/70">
              What the water serves
            </p>
            <div className="mt-4 border-t border-line">
              {demands.map((row, index) => (
                <div key={row.type} className="grid gap-3 border-b border-line py-5 sm:grid-cols-[1.15fr_1fr] sm:gap-6">
                  <div>
                    <p className="rule-num text-[0.625rem] text-ink/70">{String(index + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 font-display text-lg leading-snug text-ink">{row.type}</h3>
                    <p className="mt-1 text-[0.8125rem] leading-6 text-ink/70">{row.need}</p>
                  </div>
                  <div className="sm:pt-5">
                    <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-ink/70">
                      Worth having ready
                    </p>
                    <p className="mt-1 text-[0.8125rem] leading-6 text-ink/70">{row.ask}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="ink">
        <Contours className="pointer-events-none absolute -right-40 -top-32 h-[720px] w-[920px] text-brand-bright/15" />
        <div className="relative grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div>
            <Eyebrow light>How it comes together</Eyebrow>
            <h2 className="mt-4 max-w-md text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1.03] text-paper">
              Four questions, in order.
            </h2>
            <p className="mt-5 max-w-sm text-[0.9375rem] leading-7 text-paper/70">
              Commercial work is still a conversation before it is a schedule. These are the parts that shape the
              conversation.
            </p>
            <div className="mt-8 border-t border-line/40 pt-6">
              <p className="text-[0.8125rem] leading-6 text-paper/70">
                Prefer to describe it out loud?
              </p>
              <a
                href={company.phoneHref}
                className="mt-2 inline-flex min-h-11 items-center gap-2.5 font-display text-xl text-paper"
              >
                <Phone size={17} className="text-brand-bright" />
                {company.phone}
              </a>
            </div>
          </div>

          <ol className="border-t border-line/40">
            {phases.map((phase, index) => (
              <li key={phase.title} className="grid gap-4 border-b border-line/40 py-6 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
                <span className="rule-num text-sm text-brand-bright">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-xl leading-snug text-paper sm:text-2xl">{phase.title}</h3>
                  <p className="mt-2 max-w-xl text-[0.875rem] leading-7 text-paper/70">{phase.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-16">
          <div>
            <Eyebrow>One project, several trades</Eyebrow>
            <h2 className="mt-4 max-w-lg text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.04] text-ink">
              Clear edges between the parts.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-ink/70">
              A commercial system usually involves more than one company. The project goes more smoothly when each
              party knows what it is responsible for — including the parts Davidson does not do.
            </p>
            <p className="mt-4 max-w-lg text-base leading-7 text-ink/70">
              Every project divides the work differently. Confirm the split with everyone involved before construction
              begins rather than assuming it from a web page.
            </p>
            <div className="mt-7">
              <Button to="/contact" variant="ink">
                Request a commercial estimate
                <ArrowUpRight size={16} />
              </Button>
            </div>
          </div>

          <div className="border-t border-line">
            {coordination.map((row, index) => (
              <div key={row.who} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <div className="flex items-start gap-2.5">
                  <Check size={15} className="mt-1 shrink-0 text-brand" />
                  <h3 className="font-display text-[1.0625rem] leading-snug text-ink">{row.who}</h3>
                </div>
                <p className="text-[0.875rem] leading-6 text-ink/70">{row.role}</p>
              </div>
            ))}
            <p className="mt-5 text-xs leading-5 text-ink/70 sm:pl-[12.5rem]">
              Responsibility for permits, testing, electrical work and the building system is confirmed for each
              project.
            </p>
          </div>
        </div>
        <StrataRule className="mt-12 h-6 w-full text-line" />
      </Section>

      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-4 max-w-sm text-[clamp(2rem,3.8vw,3rem)] leading-[1.04] text-ink">
              Commercial questions, answered plainly.
            </h2>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-7 text-ink/70">
              Who is involved, what one well can serve, and what this site will not decide for you.
            </p>
            <div className="mt-6">
              <ArrowLink to="/services/site-work">Trenching &amp; excavation</ArrowLink>
            </div>
          </div>
          <FaqList items={faqs} />
        </div>
      </Section>

      <CtaBand
        eyebrow="Commercial systems"
        title="Tell us what the property has to do."
        lead="The intended use, the buildings involved and the people on the project. That is enough to start a useful conversation."
      />
    </>
  );
}
