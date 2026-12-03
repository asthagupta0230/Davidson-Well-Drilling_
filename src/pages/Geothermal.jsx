import { Seo, PageHero, Section, SectionHead, Eyebrow, Button, ArrowLink, FaqList, CtaBand, AsideCard } from "../components/Primitives.jsx";
import { GroundLoopDiagram, StrataRule } from "../components/Art.jsx";
import { ArrowUpRight } from "../components/Icons.jsx";
import { company } from "../data/site.js";

const coordination = [
  {
    title: "Your contractor designs the system",
    copy: "The geothermal or HVAC contractor specifies the system, including the loop requirement, and handles the indoor equipment.",
  },
  {
    title: "Site and sequence are discussed",
    copy: "Access for the rig, borehole locations, the header route and the order of work are talked through before drilling starts.",
  },
  {
    title: "Davidson drills and installs the loop",
    copy: "Vertical boreholes are drilled and the loop pipe is installed down-hole, to the plan coordinated with your contractor.",
  },
  {
    title: "The contractor takes it from there",
    copy: "Connection, commissioning and the indoor system belong to your geothermal or HVAC contractor. The handoff is part of the plan.",
  },
];

const faqs = [
  {
    question: "Does Davidson install complete geothermal heating and cooling systems?",
    answer:
      "No. Davidson’s published scope focuses on the vertical ground loop — drilling and down-hole installation. The geothermal or HVAC contractor specifies the system and handles the indoor equipment and commissioning.",
  },
  {
    question: "Who is responsible for the loop design?",
    answer:
      "Loop design is coordinated with your geothermal or HVAC contractor, who is responsible for the system design. Davidson’s part is drilling and installing the vertical loop to that plan.",
  },
  {
    question: "Can Davidson work with my contractor?",
    answer:
      "Yes — coordination with the geothermal or HVAC contractor is part of a ground-loop project. Call to talk through the sequence, site access and what each part of the team is responsible for.",
  },
        {
        question: "Will geothermal reduce my energy bills?",
        answer:
          "That depends on the building, the system design and how the property is used. Ask your geothermal or HVAC contractor for an assessment. For any federal, state or utility program, check the current terms directly with the program before relying on them.",
      },
  {
    question: "What does a ground loop cost?",
    answer:
      "This site does not quote prices. Cost depends on the loop design, the ground conditions and the site. Ask Davidson and your HVAC contractor so the numbers are clear before the project is scheduled.",
  },
];

export default function Geothermal() {
  return (
    <>
      <Seo
        title="Geothermal Vertical Loops | Davidson Well Drilling"
        description="Vertical ground-loop drilling and down-hole installation for geothermal projects in Northeast Georgia and Western South Carolina, coordinated with your geothermal or HVAC contractor."
      />
      <PageHero
        eyebrow="Geothermal vertical loops"
        title={
          <>
            The loop goes in the ground. <em className="italic text-brand">The system comes together above it.</em>
          </>
        }
        lead="Davidson drills and installs the vertical ground loop — the part of a geothermal project that lives below the surface — alongside the contractor responsible for the system."
        aside={
          <AsideCard
            label="Our published scope"
            items={[
              "Vertical borehole drilling",
              "Down-hole loop installation",
              "Coordination with your HVAC contractor",
              "No savings or incentive claims",
            ]}
            footer={<ArrowLink to="/contact">Talk about a loop project</ArrowLink>}
          />
        }
      />

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
          <div>
            <Eyebrow>Two scopes, one project</Eyebrow>
            <h2 className="mt-4 max-w-xl text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.03] text-ink">
              A geothermal project has two halves.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-ink/70">
              One half is underground: the boreholes and the loop pipe that exchange heat with the ground. The other is
              inside the building: the heat pump, distribution and controls that make the system run.
            </p>
            <p className="mt-4 max-w-xl text-base leading-7 text-ink/70">
              Davidson’s published work is the underground half — drilling vertical boreholes and installing the loop
              down-hole. A geothermal or HVAC contractor designs the system, handles the indoor equipment and commissions
              the result. The two scopes meet at a header, and the coordination is discussed before work starts.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-ink p-5 text-paper">
                <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-brand-bright">Davidson</p>
                <p className="mt-2 text-[0.875rem] leading-6 text-paper/75">
                  Vertical boreholes, loop pipe installation, and the site work around them.
                </p>
              </div>
              <div className="rounded-lg border border-line bg-paper p-5">
                <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink">HVAC contractor</p>
                <p className="mt-2 text-[0.875rem] leading-6 text-ink/70">
                  System design, indoor equipment, connection, commissioning and performance expectations.
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-lg border-l-2 border-brand pl-4 text-[0.8125rem] leading-6 text-ink/70">
              Every project has its own division of responsibility. Confirm the details with both parties before work is
              scheduled.
            </p>
          </div>

          <GroundLoopDiagram />
        </div>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="How it comes together"
          title="Coordinated, not improvised."
          lead="A ground loop is only useful if it fits the system above it. The sequence below is the shape of a project; the specifics are confirmed for your property."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {coordination.map((step, index) => (
            <div key={step.title} className="flex flex-col rounded-lg border border-line bg-paper p-5 sm:p-6">
              <span className="rule-num text-xs text-ink">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-display text-lg leading-snug text-ink">{step.title}</h3>
              <p className="mt-2 text-[0.8125rem] leading-6 text-ink/70">{step.copy}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Button to="/contact" variant="ink">
            Start a loop conversation
            <ArrowUpRight size={16} />
          </Button>
          <ArrowLink href={company.phoneHref}>Call {company.phone}</ArrowLink>
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>A note on claims</Eyebrow>
            <h2 className="mt-4 max-w-sm text-[clamp(2rem,3.8vw,2.9rem)] leading-[1.04] text-ink">
              No savings numbers. No incentive guesses.
            </h2>
          </div>
          <div className="space-y-4 text-[0.9375rem] leading-7 text-ink/70">
            <p>
              Geothermal performance depends on the building, the system design, the ground and how the property is used.
              Those are questions for your geothermal or HVAC contractor, not claims this site can make.
            </p>
            <p>
              The same goes for incentives. Federal, state and utility programs change, and eligibility depends on your
              project. Check any current program directly with the program administrator and date the information before
              relying on it.
            </p>
            <p className="border-l-2 border-brand pl-4 text-[0.8125rem] leading-6 text-ink/70">
              Davidson’s published scope is the vertical ground loop. Confirm all technical details, site requirements and
              responsibilities with the company before publication or construction.
            </p>
          </div>
        </div>
        <StrataRule className="mt-12 h-6 w-full text-line" />
      </Section>

      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-4 max-w-sm text-[clamp(2rem,3.8vw,3rem)] leading-[1.04] text-ink">Before the loop goes in.</h2>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-7 text-ink/70">
              Who does what, how the work is sequenced, and what this site will not promise.
            </p>
          </div>
          <FaqList items={faqs} />
        </div>
      </Section>

      <CtaBand
        eyebrow="Geothermal"
        title="Planning a ground loop?"
        lead="Tell us about the property and the contractor you’re working with. We’ll talk through access, sequence and the part of the project Davidson handles."
      />
    </>
  );
}
