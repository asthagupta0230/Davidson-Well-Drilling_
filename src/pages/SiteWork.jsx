import { Seo, PageHero, Section, SectionHead, Eyebrow, Button, ArrowLink, FaqList, CtaBand, AsideCard } from "../components/Primitives.jsx";
import { StrataRule } from "../components/Art.jsx";
import { ArrowUpRight, Phone } from "../components/Icons.jsx";
import { company } from "../data/site.js";

const services = [
  {
    id: "trenching",
    number: "01",
    title: "Trenching",
    copy: "Trenches for the lines and equipment a well system needs. Tell us the route, what the trench is for, and how the ground can be reached.",
    detail: "Depth, length, soil and the route all affect the work. Ask about the requirements for your site rather than assuming a standard trench.",
  },
  {
    id: "excavating",
    number: "02",
    title: "Excavating",
    copy: "Moving ground for a project — access, pads, repairs or site preparation around the well and building.",
    detail: "Conditions vary from property to property. Access, slope, rock and where utilities run are part of the conversation.",
  },
  {
    id: "abandonment",
    number: "03",
    title: "Well abandonment",
    copy: "Permanently closing a well that is no longer in use, so it is not left as an open hole or an unmapped liability on the property.",
    detail: "Requirements vary by state and county. Ask Davidson what applies to your well and who is responsible for each part of the process.",
  },
];

const faqs = [
  {
    question: "How do I know whether a well needs to be abandoned?",
    answer:
      "If a well is no longer used and will not be returned to service — for example after a replacement well is in place — abandonment is worth discussing. Requirements depend on the state, county and the well itself, so start with a call.",
  },
  {
    question: "Do you handle permits for trenching or abandonment?",
    answer:
      "Requirements vary by state and county, and by the type of work. Ask Davidson what applies to your property and who is responsible for each part before work is scheduled.",
  },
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
];

export default function SiteWork() {
  return (
    <>
      <Seo
        title="Trenching, Excavating & Well Abandonment | Davidson Well Drilling"
        description="Trenching, excavating and well abandonment for properties in Northeast Georgia and Western South Carolina. What each service covers and how to ask about site-specific requirements."
      />
      <PageHero
        eyebrow="Trenching, excavating & abandonment"
        title={
          <>
            The ground work is <em className="italic text-brand">part of the plan.</em>
          </>
        }
        lead="Trenches for lines, excavation around a project, and the permanent closure of a well that is no longer in use. Site-specific work, talked through before it starts."
        aside={
          <AsideCard
            label="What’s included"
            items={["Trenching for well and site work", "Excavation and site preparation", "Well abandonment", "Site-specific requirements"]}
            footer={<ArrowLink to="/contact">Describe your site</ArrowLink>}
          />
        }
      />

      <Section tone="paper">
        <SectionHead
          eyebrow="Three kinds of ground work"
          title="Different jobs, different questions."
          lead="Each of these depends on the property more than on a standard procedure. The useful first step is describing the site and what the work is for."
        />
        <div className="mt-10 border-t border-line">
          {services.map((service) => (
            <div key={service.id} id={service.id} className="grid gap-4 border-b border-line py-8 sm:grid-cols-[4rem_1fr] sm:gap-8 sm:py-10 lg:grid-cols-[5rem_1fr_1fr] lg:gap-10">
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
              ["What the ground is like", "Rock, brand, wet ground — anything you already know."],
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
            <h2 className="mt-4 max-w-sm text-[clamp(2rem,3.8vw,3rem)] leading-[1.04] text-ink">Site work questions.</h2>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-7 text-ink/70">
              Abandonment requirements, utility lines and what to describe when you call.
            </p>
            <div className="mt-6">
              <Button to="/contact" variant="ink" size="sm">
                Ask about your site
                <ArrowUpRight size={15} />
              </Button>
            </div>
          </div>
          <FaqList items={faqs} />
        </div>
      </Section>

      <CtaBand
        eyebrow="Site work"
        title="Tell us what the ground needs to do."
        lead="Where the work is, what it’s for, and how the site can be reached. That’s enough to start a useful conversation."
      />
    </>
  );
}
