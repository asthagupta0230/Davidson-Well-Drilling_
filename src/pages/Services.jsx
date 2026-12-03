import { Link } from "../lib/router.jsx";
import { Seo, PageHero, Section, SectionHead, Eyebrow, Button, ArrowLink, Reveal, CtaBand } from "../components/Primitives.jsx";
import { Contours, StrataRule } from "../components/Art.jsx";
import { ArrowRight, Phone } from "../components/Icons.jsx";
import { company } from "../data/site.js";

const groups = [
  {
    number: "01",
    title: "You need a water supply",
    intro: "A new home, a property without a well, or a system that has to be planned from the ground up.",
    links: [{ label: "Residential water wells", to: "/services/water-wells", note: "Wells and well systems" }],
    extra: "Start with the property location, what the water has to serve, and any site details you already know.",
  },
  {
    number: "02",
    title: "Your existing well is underperforming",
    intro: "Output dropped, pressure is inconsistent, or the well never kept up with the property.",
    links: [
      { label: "Hydro-fracturing", to: "/services/hydro-fracturing", note: "For low-yield wells" },
      { label: "Pumps & pump service", to: "/services/pumps", note: "If the pump is the suspect" },
    ],
    extra: "Bring the well’s history and symptoms. The right answer may be service, hydro-fracturing, or a new well.",
  },
  {
    number: "03",
    title: "You need pump work",
    intro: "No water, low pressure, a pump that cycles, or equipment that needs replacing.",
    links: [{ label: "Pump sales & pump service", to: "/services/pumps", note: "Submersible pumps and service" }],
    extra: "Pump age, model information and any service records help the conversation start in the right place.",
  },
  {
    number: "04",
    title: "You’re planning a commercial project",
    intro: "A business, farm or property with water demand and site work beyond a single household system.",
    links: [{ label: "Commercial water systems", to: "/services/commercial", note: "Businesses, farms and larger properties" }],
    extra: "Bring the intended use, the property layout, and anyone else involved in the project.",
  },
  {
    number: "05",
    title: "You’re exploring geothermal",
    intro: "A vertical ground loop, planned and installed alongside your geothermal or HVAC contractor.",
    links: [{ label: "Geothermal vertical loops", to: "/services/geothermal", note: "Drilling and down-hole installation" }],
    extra: "Your contractor’s system design and the site plan are the starting point for the loop conversation.",
  },
  {
    number: "06",
    title: "You need ground work or a well closed",
    intro: "Trenching and excavation, or permanently closing a well that is no longer in use.",
    links: [
      { label: "Trenching & excavation", to: "/services/site-work", note: "Lines, access and site work" },
      { label: "Well abandonment", to: "/services/well-abandonment", note: "Closing an unused well" },
    ],
    extra: "Describe the route, the purpose and the site access. Requirements vary by property and by state.",
  },
];

export default function ServicesLanding() {
  return (
    <>
      <Seo
        title="Well & Water Services | Davidson Well Drilling"
        description="Water wells and well systems, pump sales and service, hydro-fracturing, geothermal vertical loops, trenching, excavating and well abandonment in Northeast Georgia and Western South Carolina."
      />
      <PageHero
        eyebrow="Services"
        title={
          <>
            Start with the problem, <em className="italic text-brand">not the service name.</em>
          </>
        }
        lead="Most people call with a situation rather than a category — no water, a new property, a project that needs ground work. These six paths cover the work Davidson does and where each one begins."
        aside={
          <div className="rounded-lg border border-line bg-paper p-6">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink/70">If you’d rather talk</p>
            <a href={company.phoneHref} className="mt-3 flex min-h-11 items-center gap-2.5 font-display text-2xl text-ink">
              <Phone size={19} className="text-brand" />
              {company.phone}
            </a>
            <p className="mt-2 text-sm leading-6 text-ink/70">
              Describe the property and what you’re running into. We’ll help you work out which service fits.
            </p>
            <Button to="/contact" variant="ink" size="sm" className="mt-5 w-full">
              Request an Estimate
            </Button>
          </div>
        }
      />

      <Section tone="paper">
        <div className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>By situation</Eyebrow>
            <h2 className="mt-4 max-w-xs text-[clamp(1.9rem,3.4vw,2.7rem)] leading-[1.05] text-ink">
              Six starting points.
            </h2>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-7 text-ink/70">
              Each path leads to a service page with the scope, what to expect, and the questions worth asking before an
              estimate.
            </p>
            <Contours className="mt-8 hidden h-52 w-full text-brand/15 lg:block" />
          </div>

          <ol className="border-t border-line">
            {groups.map((group, index) => (
              <Reveal as="li" key={group.number} delay={index * 30} className="border-b border-line py-8 first:pt-7 sm:py-10">
                <div className="grid gap-5 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
                  <span className="rule-num text-sm text-ink">{group.number}</span>
                  <div>
                    <h3 className="font-display text-[1.5rem] leading-tight text-ink sm:text-[1.9rem]">{group.title}</h3>
                    <p className="mt-2 max-w-2xl text-[0.9375rem] leading-7 text-ink/70">{group.intro}</p>
                    <ul className="mt-5 space-y-2">
                      {group.links.map((link) => (
                        <li key={link.to}>
                          <Link
                            to={link.to}
                            className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-line py-3"
                          >
                            <span className="flex items-center gap-2 text-[0.9375rem] font-medium text-ink transition-colors group-hover:underline group-hover:decoration-brand">
                              {link.label}
                              <ArrowRight size={14} className="text-ink/70 transition-transform group-hover:translate-x-1 group-hover:text-brand" />
                            </span>
                            <span className="text-xs text-ink/70">{link.note}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-[0.8125rem] leading-6 text-ink/70">{group.extra}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="white">
        <div className="flex flex-col gap-6">
          <StrataRule className="h-5 w-full text-line" />
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHead
              eyebrow="Not sure which one?"
              title="That’s a normal place to start."
              lead="Call and describe the property in your own words. The first job is working out what information is needed — not choosing a service from a list."
              className="max-w-2xl"
            />
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button to="/contact">Request an Estimate</Button>
              <ArrowLink to="/faqs">Read the FAQs</ArrowLink>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
