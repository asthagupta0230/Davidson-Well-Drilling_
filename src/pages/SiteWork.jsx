import { Seo, PageHero, Section, SectionHead, Eyebrow, Button, ArrowLink, FaqList, CtaBand, AsideCard } from "../components/Primitives.jsx";
import { StrataRule } from "../components/Art.jsx";
import { ArrowUpRight, Phone } from "../components/Icons.jsx";
import { company } from "../data/site.js";

const services = [
  {
    id: "trenching",
    number: "01",
    title: "Trenching",
    copy: "Trenches for the lines a well system needs — from the well to the building, between structures, or out to equipment on the property.",
    detail:
      "Depth, length, soil and the route all affect the work. Ask about the requirements for your site rather than assuming a standard trench.",
  },
  {
    id: "excavating",
    number: "02",
    title: "Excavating",
    copy: "Moving ground for access, pads, repairs or site preparation around the well and the building.",
    detail:
      "Conditions vary from property to property. Access, slope, rock and where utilities run are part of the conversation.",
  },
];

const faqs = [
  {
    question: "Can you trench for a line to a new building?",
    answer:
      "Trenching is part of the published scope, and the details depend on the route, depth, purpose and site. Describe what the line is for and where it needs to go, and the team can tell you what information is needed.",
  },
  {
    question: "What if there are utilities in the way?",
    answer:
      "Utilities are a site-specific concern and should be identified before any digging. Ask Davidson what is needed for your property, and have any utility information ready when you call.",
  },
  {
    question: "How deep does a trench need to be?",
    answer:
      "Depth depends on what the line is for and the requirements that apply to your property. Ask Davidson what is needed for your site; this page does not set a standard depth.",
  },
  {
    question: "Do you handle permits for trenching or excavation?",
    answer:
      "Requirements vary by state and county, and by the type of work. Ask Davidson what applies to your property and who is responsible for each part before work is scheduled.",
  },
];

export default function SiteWork() {
  return (
    <>
      <Seo
        title="Trenching & Excavation | Davidson Well Drilling"
        description="Trenching and excavation for well systems and properties in Northeast Georgia and Western South Carolina. What the work covers and what to describe about your site."
      />
      <PageHero
        eyebrow="Trenching & excavation"
        title={
          <>
            The ground work is <em className="italic text-brand">part of the plan.</em>
          </>
        }
        lead="Line trenches and excavation for well systems and the sites around them. Site-specific work, talked through before it starts."
        aside={
          <AsideCard
            label="What’s included"
            items={[
              "Trenches for well and site lines",
              "Excavation and site preparation",
              "Access and equipment pads",
              "Site-specific requirements",
            ]}
            footer={<ArrowLink to="/contact">Describe your site</ArrowLink>}
          />
        }
      />

      <Section tone="paper">
        <SectionHead
          eyebrow="Two kinds of ground work"
          title="Different jobs, different questions."
          lead="Each of these depends on the property more than on a standard procedure. The useful first step is describing the site and what the work is for."
        />
        <div className="mt-10 border-t border-line">
          {services.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="grid gap-4 border-b border-line py-8 sm:grid-cols-[4rem_1fr] sm:gap-8 sm:py-10 lg:grid-cols-[5rem_1fr_1fr] lg:gap-10"
            >
              <span className="rule-num text-sm text-ink">{service.number}</span>
              <div>
                <h3 className="font-display text-[1.65rem] leading-tight text-ink sm:text-[2rem]">{service.title}</h3>
              </div>
              <div>
                <p className="text-[0.9375rem] leading-7 text-ink/70">{service.copy}</p>
                <p className="mt-3 text-[0.8125rem] leading-6 text-ink/70">{service.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <section aria-label="Trenching in the field" className="bg-paper py-10 sm:py-12">
        <div className="container-page">
          <figure className="grid gap-x-8 gap-y-4 lg:grid-cols-12 lg:items-end">
            <div className="overflow-hidden rounded-lg bg-paper lg:col-span-8">
              <img
                src="/images/trench-detail.jpg"
                alt="A narrow line trench cut across a lawn toward a house, with an excavator bucket beside it."
                className="h-[240px] w-full object-cover object-center sm:h-[300px] lg:h-[340px]"
                loading="lazy"
              />
            </div>
            <figcaption className="flex items-start gap-3 text-xs leading-5 text-ink/70 lg:col-span-4">
              <span className="mt-2 h-px w-5 shrink-0 bg-brand" aria-hidden="true" />
              A line trench cut across open ground, before the pipe goes in. Illustrative image, not a Davidson project.
            </figcaption>
          </figure>
        </div>
      </section>

      <Section tone="sand">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Eyebrow>Before the ground is opened</Eyebrow>
            <h2 className="mt-4 max-w-md text-[clamp(2rem,3.8vw,3rem)] leading-[1.04] text-ink">
              What the site needs to tell us.
            </h2>
            <p className="mt-5 max-w-md text-[0.9375rem] leading-7 text-ink/70">
              None of these answers have to be perfect. They help Davidson ask the right questions and explain what the
              work would involve.
            </p>
            <a href={company.phoneHref} className="mt-6 inline-flex min-h-11 items-center gap-2 font-display text-xl text-ink">
              <Phone size={17} className="text-brand" />
              {company.phone}
            </a>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              ["Where the trench goes", "The route, the length and what the line is for."],
              ["How deep it needs to be", "Depth is part of the requirement — not a guess."],
              ["What’s underground", "Utilities, existing lines, tanks or structures in the way."],
              ["How to reach it", "Access for equipment, gates, slopes, trees and surface."],
              ["What the ground is like", "Rock, clay, wet ground — anything you already know."],
              ["Who else is involved", "Other trades, the builder, or the utility company."],
            ].map(([title, copy]) => (
              <li key={title} className="rounded-lg border border-line bg-paper p-5">
                <h3 className="font-display text-[1.0625rem] leading-snug text-ink">{title}</h3>
                <p className="mt-1.5 text-[0.8125rem] leading-6 text-ink/70">{copy}</p>
              </li>
            ))}
          </ul>
        </div>
        <StrataRule className="mt-12 h-6 w-full text-line" />
      </Section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-4 max-w-sm text-[clamp(2rem,3.8vw,3rem)] leading-[1.04] text-ink">
              Trenching questions.
            </h2>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-7 text-ink/70">
              Utilities, depth and what to describe when you call.
            </p>
            <div className="mt-6">
              <Button to="/contact" variant="ink" size="sm">
                Ask about your site
                <ArrowUpRight size={15} />
              </Button>
            </div>
            <div className="mt-7 rounded-lg border border-line bg-paper p-5">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink/70">
                Closing an unused well?
              </p>
              <p className="mt-2 text-[0.8125rem] leading-6 text-ink/70">
                Well abandonment is a separate service with its own requirements.
              </p>
              <div className="mt-2">
                <ArrowLink to="/services/well-abandonment">Well abandonment</ArrowLink>
              </div>
            </div>
          </div>
          <FaqList items={faqs} />
        </div>
      </Section>

      <CtaBand
        eyebrow="Trenching & excavation"
        title="Tell us what the ground needs to do."
        lead="Where the work is, what it’s for, and how the site can be reached. That’s enough to start a useful conversation."
      />
    </>
  );
}
