import { Link } from "../lib/router.jsx";
import { Seo, Section, SectionHead, Eyebrow, Button, ArrowLink, Reveal, FaqList, CtaBand, Container } from "../components/Primitives.jsx";
import { Contours, GroundLoopDiagram, ServiceAreaArt, StrataRule } from "../components/Art.jsx";
import { ArrowRight, ArrowUpRight, MapPin, Phone } from "../components/Icons.jsx";
import { company, gallery, homeFaqs, trustPoints } from "../data/site.js";

const startingPoints = [
  {
    title: "I need a new well",
    note: "Residential and commercial well systems.",
    to: "/services/water-wells",
  },
  {
    title: "My well is producing less",
    note: "Ask Davidson about low-yield options.",
    to: "/services/hydro-fracturing",
  },
  {
    title: "I need pump or site work",
    note: "Pumps, geothermal, trenching, and excavation.",
    to: "/services/pumps",
  },
];

function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <Contours className="pointer-events-none absolute -right-44 -top-40 h-[640px] w-[900px] text-brand/[0.08]" />

      <div className="container-page relative pb-11 pt-10 sm:pb-12 sm:pt-14 lg:pb-14 lg:pt-16">
        <div className="max-w-5xl">
          <Eyebrow className="tracking-[0.13em] sm:tracking-[0.16em]">
            Well drilling &amp; water services · Northeast Georgia &amp; Western South Carolina
          </Eyebrow>
          <h1 className="mt-5 max-w-[21ch] text-[clamp(2.35rem,4.6vw,3.5rem)] leading-[1.02] text-ink">
            Need a new well—or <em className="italic text-brand">help with the one you have?</em>
          </h1>
          <div className="mt-7 grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-14">
            <p className="max-w-[52ch] text-base leading-7 text-ink/75 sm:text-[1.0625rem] sm:leading-8">
              Davidson helps with new wells, pumps that have stopped or slowed, low water yield, and the property work
              around a well system.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 lg:pb-1.5">
              <Button to="/contact" className="min-h-[3.25rem] px-7">
                Request an Estimate
                <ArrowUpRight size={17} />
              </Button>
              <ArrowLink href={company.phoneHref}>Call Davidson · {company.phone}</ArrowLink>
            </div>
          </div>
        </div>

        <div id="start" className="mt-10 scroll-mt-28 sm:mt-12">
          <div className="overflow-hidden rounded-lg border border-line">
            <div className="flex items-center gap-3 border-b border-line px-5 py-3.5 sm:px-6">
              <span className="h-px w-5 shrink-0 bg-brand" aria-hidden="true" />
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.17em] text-ink/70">
                Choose a starting point
              </p>
            </div>
            <div className="grid md:grid-cols-3">
              {startingPoints.map((point, index) => (
                <Link
                  key={point.title}
                  to={point.to}
                  className="group flex min-h-[5.25rem] items-start gap-4 border-t border-line px-5 py-5 transition-colors first:border-t-0 hover:bg-ink/[0.035] sm:px-6 sm:py-6 md:min-h-[6.75rem] md:border-l md:border-t-0 md:first:border-l-0"
                >
                  <span className="rule-num mt-0.5 text-[0.6875rem] text-ink/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[1.0625rem] leading-snug text-ink sm:text-[1.15rem]">
                      {point.title}
                    </span>
                    <span className="mt-1 block text-[0.8125rem] leading-6 text-ink/70">{point.note}</span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="mt-1 shrink-0 text-ink/70 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBand() {
  return (
    <section aria-label="Why property owners call Davidson" className="border-y border-line bg-paper">
      <div className="container-page grid grid-cols-2 md:grid-cols-4">
        {trustPoints.map((point, index) => (
          <div
            key={point.label}
            className="flex gap-3 border-line py-6 pr-4 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0"
          >
            <span className="rule-num mt-0.5 text-xs text-ink/70">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p className="min-h-10 text-[0.8125rem] font-semibold leading-5 text-ink sm:min-h-0">{point.label}</p>
              <p className="mt-1 text-xs leading-5 text-ink/70">{point.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const serviceGroups = [
  {
    title: "Planning a water source",
    copy: "A new well, or the system that turns it into water at the tap — for a home, a business or a property being developed.",
    links: [
      {
        label: "Residential water wells",
        note: "New wells for homes and the system around them.",
        to: "/services/water-wells",
      },
      {
        label: "Commercial water systems",
        note: "Wells and systems for businesses, farms and larger properties.",
        to: "/services/commercial",
      },
      {
        label: "Well systems",
        note: "Pumps, pressure and piping matched to the well.",
        to: "/services/water-wells",
      },
    ],
  },
  {
    title: "Addressing an existing well or pump",
    copy: "When the water changes — less of it, none at all, or equipment that needs attention — start with what the well is doing.",
    links: [
      {
        label: "Hydro-fracturing",
        note: "An option to evaluate when a well is producing less water.",
        to: "/services/hydro-fracturing",
      },
      {
        label: "Pumps & pump service",
        note: "Sales, service and the equipment around the pump.",
        to: "/services/pumps",
      },
    ],
  },
  {
    title: "Planning other property work",
    copy: "Ground loops, trenches and closing an old well — the work that sits below and beside the building.",
    links: [
      {
        label: "Geothermal vertical loops",
        note: "Drilling and down-hole loop installation.",
        to: "/services/geothermal",
      },
      {
        label: "Trenching & excavation",
        note: "Line trenches, access and site ground work.",
        to: "/services/site-work",
      },
      {
        label: "Well abandonment",
        note: "Permanent closure of a well no longer in use.",
        to: "/services/well-abandonment",
      },
    ],
  },
];

function ServicesOverview() {
  return (
    <Section id="services" tone="paper">
      <SectionHead
        eyebrow="Services"
        title={
          <>
            Well and water services, <em className="italic text-brand">grouped by what you need.</em>
          </>
        }
        lead="Three starting points, and the services inside each one. If you are not sure where you fit, a short call is enough to work it out."
        action={<ArrowLink to="/services">All services</ArrowLink>}
      />

      <div className="mt-10 border-t border-line sm:mt-12">
        {serviceGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 60}>
            <div className="grid gap-6 border-b border-line py-8 md:grid-cols-[0.82fr_1.18fr] md:gap-14 md:py-10">
              <div>
                <h3 className="max-w-sm font-display text-[1.35rem] leading-[1.14] text-ink sm:text-[1.7rem]">
                  {group.title}
                </h3>
                <p className="mt-3 max-w-sm text-[0.9375rem] leading-7 text-ink/70">{group.copy}</p>
              </div>
              <ul className="grid content-start gap-x-10 gap-y-1 sm:grid-cols-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="group -mx-3 block rounded-md px-3 py-3 transition-colors hover:bg-ink/[0.035]"
                    >
                      <span className="flex items-baseline gap-2">
                        <span className="text-[0.9375rem] font-medium leading-6 text-ink">{link.label}</span>
                        <ArrowRight
                          size={14}
                          className="shrink-0 text-ink/70 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-brand"
                        />
                      </span>
                      <span className="mt-0.5 block text-[0.8125rem] leading-6 text-ink/70">{link.note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function WaterWellFeature() {
  return (
    <Section tone="sand">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
        <Reveal>
          <figure>
            <div className="overflow-hidden rounded-lg">
              <img
                src="/images/well-head.jpg"
                alt="A steel wellhead and casing set in grass beside a gravel drive, with coiled pipe and a service truck behind."
                className="h-[260px] w-full object-cover object-[50%_62%] sm:h-[320px] lg:h-[360px]"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 flex items-start gap-3 text-xs leading-5 text-ink/70">
              <span className="mt-2 h-px w-5 shrink-0 bg-ink/25" aria-hidden="true" />
              Illustrative image: a wellhead and casing at the surface, with the pump and system below.
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <Eyebrow>New wells &amp; well systems</Eyebrow>
          <h2 className="mt-4 max-w-lg text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.02] text-ink">
            A new well starts with the property.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-ink/70">
            For a home, a business or a property being developed, the conversation starts with the site: where it is,
            what the water will serve, how the drilling rig can get in, and what is already known about the ground and
            any older well.
          </p>
          <p className="mt-4 max-w-lg text-base leading-7 text-ink/70">
            From there, Davidson can walk through the well and the system around it — pump, controls and piping — and
            explain the scope before the work begins.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to="/contact">
              Request an Estimate
              <ArrowUpRight size={16} />
            </Button>
            <ArrowLink to="/services/water-wells">Water wells &amp; well systems</ArrowLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

const hydroSteps = [
  {
    title: "Discuss the well’s symptoms and history.",
    copy: "When output dropped, what the pump is doing, and anything you know about how the well was built.",
  },
  {
    title: "Review whether hydro-fracturing may be appropriate.",
    copy: "Suitability depends on the well. Davidson will identify what information is needed and whether this is worth pursuing.",
  },
  {
    title: "Explain the work and next steps before proceeding.",
    copy: "What the process involves for your property, and what happens afterwards — discussed before anything is scheduled.",
  },
];

function HydroFeature() {
  return (
    <Section id="hydro" tone="ink">
      <Contours className="pointer-events-none absolute -left-32 -top-24 h-[620px] w-[820px] text-brand-bright/15" />
      <div className="relative grid gap-12 lg:grid-cols-[1fr_0.92fr] lg:gap-20">
        <div>
          <Eyebrow light>Existing wells · Low yield</Eyebrow>
          <h2 className="mt-4 max-w-xl text-[clamp(2.3rem,4.4vw,3.7rem)] leading-[1.02] text-paper">
            A new well may not be the only option.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-paper/70">
            If your well is producing less water than it used to, hydro-fracturing is one possibility to review. Ask
            Davidson whether it could be appropriate for your well — and what the alternatives look like.
          </p>
          <div className="mt-8">
            <Button to="/services/hydro-fracturing" variant="light">
              Understand hydro-fracturing
              <ArrowUpRight size={16} />
            </Button>
          </div>
          <p className="mt-7 max-w-md border-l-2 border-brand pl-4 text-[0.8125rem] leading-6 text-paper/70">
            No success rate is published here. Hydro-fracturing is an option to evaluate, not a promised fix.
          </p>
        </div>

        <ol className="border-t border-line/40">
          {hydroSteps.map((step, index) => (
            <li key={step.title} className="flex gap-5 border-b border-line/40 py-6">
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-brand-bright/40 font-display text-xs text-brand-bright">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-lg leading-snug text-paper">{step.title}</h3>
                <p className="mt-1.5 text-[0.875rem] leading-6 text-paper/70">{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

const pumpDetails = [
  {
    label: "Pump sales",
    value: "Submersible pumps for residential and commercial systems, with current models and availability confirmed when you call.",
  },
  {
    label: "Pump service",
    value: "For a pump that has stopped, cycles on and off, or isn’t holding pressure the way it used to.",
  },
  {
    label: "Equipment around it",
    value: "Pressure tanks, switches and controls — the parts that keep water moving once the pump is in the well.",
  },
];

function PumpFeature() {
  return (
    <Section tone="white">
      <div className="grid gap-9 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:items-center lg:gap-14">
        <Reveal>
          <figure>
            <div className="overflow-hidden rounded-lg">
              <img
                src="/images/pump-equipment.jpg"
                alt="A submersible pump on a pallet beside a pressure tank and control box, with a service truck parked behind."
                className="h-[220px] w-full object-cover object-[50%_58%] sm:h-[260px] lg:h-[300px]"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 flex items-start gap-3 text-xs leading-5 text-ink/70">
              <span className="mt-2 h-px w-5 shrink-0 bg-ink/25" aria-hidden="true" />
              Illustrative image: a submersible pump and pressure tank before installation.
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <Eyebrow>Pumps &amp; water systems</Eyebrow>
          <h2 className="mt-4 max-w-xl text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.02] text-ink">
            When the pump is the problem.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-ink/70">
            No water, low pressure or a pump that keeps cycling can have more than one cause. Describe what you are
            seeing and hearing, and the conversation can start with the system rather than a part number.
          </p>

          <dl className="mt-7 grid gap-x-10 border-t border-line sm:grid-cols-2">
            {pumpDetails.map((detail) => (
              <div key={detail.label} className="border-b border-line py-4">
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink">{detail.label}</dt>
                <dd className="mt-1.5 text-[0.875rem] leading-6 text-ink/70">{detail.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to="/services/pumps" variant="ink">
              Pumps &amp; pump service
              <ArrowUpRight size={16} />
            </Button>
            <ArrowLink href={company.phoneHref}>Talk through a pump problem</ArrowLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

const processSteps = [
  {
    title: "Start the conversation",
    copy: "Describe the property and the issue — what you’re seeing, hearing, or planning. You don’t need the technical words.",
  },
  {
    title: "Discuss the right service",
    copy: "Davidson helps identify what information is needed and which service fits. Sometimes the answer is a conversation, not a work order.",
  },
  {
    title: "Review the estimate and plan",
    copy: "Scope, timing and next steps are explained directly, so you know what is being proposed and what happens next.",
  },
  {
    title: "Schedule the work",
    copy: "Details are coordinated with the team. If the plan changes once work begins, you hear about it from Davidson.",
  },
];

function Process() {
  return (
    <Section tone="white">
      <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div>
          <Eyebrow>Working together</Eyebrow>
          <h2 className="mt-4 max-w-md text-[clamp(2.2rem,4.2vw,3.4rem)] leading-[1.03] text-ink">
            What to expect when you call.
          </h2>
          <p className="mt-5 max-w-sm text-base leading-7 text-ink/70">
            A family business works on conversations. Here is the shape of one, from the first call to the work itself.
          </p>
          <div className="mt-8 rounded-lg border border-line bg-paper p-6">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink/70">Helpful to have</p>
            <ul className="mt-4 space-y-2.5">
              {[
                "The property location or ZIP code",
                "What you’re seeing, hearing or planning",
                "Any well, pump or service records",
              ].map((item) => (
                <li key={item} className="flex gap-2.5 text-[0.875rem] leading-6 text-ink/70">
                  <span className="mt-2.5 size-1 shrink-0 rounded-full bg-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ol className="relative">
          {processSteps.map((step, index) => (
            <li key={step.title} className="relative grid grid-cols-[2.5rem_1fr] gap-5 pb-9 last:pb-0 sm:grid-cols-[3rem_1fr] sm:gap-6">
              <span className="relative z-10 grid size-10 place-items-center rounded-full bg-ink font-display text-[0.8125rem] text-paper sm:size-11">
                {String(index + 1).padStart(2, "0")}
              </span>
              {index < processSteps.length - 1 && (
                <span className="absolute left-5 top-11 h-[calc(100%-2.75rem)] w-px bg-ink/15 sm:left-[1.375rem]" aria-hidden="true" />
              )}
              <div className="pt-1.5">
                <h3 className="font-display text-xl leading-snug text-ink sm:text-2xl">{step.title}</h3>
                <p className="mt-2 max-w-xl text-[0.9375rem] leading-7 text-ink/70">{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

function GeothermalFeature() {
  return (
    <Section id="geothermal" tone="sand">
      <div className="grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-16">
        <Reveal>
          <GroundLoopDiagram />
        </Reveal>
        <div>
          <Eyebrow>Geothermal</Eyebrow>
          <h2 className="mt-4 max-w-lg text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.02] text-ink">
            Geothermal starts underground.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-ink/70">
            A vertical ground loop uses the steadier temperature below the surface to exchange heat with a geothermal
            system. Davidson’s published scope is the drilling and down-hole installation of that loop, working alongside
            the contractor responsible for the system.
          </p>

          <dl className="mt-7 border-t border-line">
            <div className="grid gap-1 border-b border-line py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
              <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink">Davidson</dt>
              <dd className="text-[0.875rem] leading-6 text-ink/70">
                Drilling the vertical boreholes and installing the loop pipe down-hole.
              </dd>
            </div>
            <div className="grid gap-1 border-b border-line py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
              <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink">HVAC contractor</dt>
              <dd className="text-[0.875rem] leading-6 text-ink/70">
                System design, indoor equipment and commissioning. The sequence is coordinated before work starts.
              </dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to="/services/geothermal" variant="ink">
              Geothermal vertical loops
              <ArrowUpRight size={16} />
            </Button>
            <ArrowLink href={company.phoneHref}>Talk about a loop project</ArrowLink>
          </div>
          <p className="mt-6 max-w-md text-xs leading-5 text-ink/70">
            No energy savings, incentive amounts or tax credits are stated here. Ask your geothermal or HVAC contractor
            about your property, and verify any program directly.
          </p>
        </div>
      </div>
    </Section>
  );
}

function Story() {
  return (
    <Section tone="sand">
      <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-16">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-lg">
            <img
              src="/images/ridges.jpg"
              alt="Layered blue-green ridges of the Appalachian foothills fading into morning fog in Northeast Georgia."
              className="h-[280px] w-full object-cover object-center sm:h-[340px] lg:h-[360px]"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-5 left-5 rounded-md bg-ink px-5 py-4 text-paper shadow-lg sm:left-8">
            <p className="font-display text-3xl leading-none">1973</p>
            <p className="mt-1 text-[0.5625rem] font-semibold uppercase tracking-[0.16em] text-paper/70">
              Serving the region since
            </p>
          </div>
        </Reveal>

        <div>
          <Eyebrow>About Davidson</Eyebrow>
          <h2 className="mt-4 max-w-lg text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.02] text-ink">
            A family business, working close to home.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-ink/70">
            Davidson Well Drilling has worked in Northeast Georgia and Western South Carolina since 1973. The company is
            family-owned, based in Turnerville, and set up for residential and commercial well work — not a call center
            routing you somewhere else.
          </p>
          <p className="mt-4 max-w-lg text-base leading-7 text-ink/70">
            That means the person who answers can talk about wells, pumps, loops and site work in the same conversation,
            and the team that plans the job is the team in the field.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-y-5 border-t border-line pt-6 sm:grid-cols-3">
            <div>
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-ink/70">Home base</p>
              <p className="mt-1 text-sm font-medium text-ink">Turnerville, GA</p>
            </div>
            <div>
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-ink/70">Serving since</p>
              <p className="mt-1 text-sm font-medium text-ink">1973</p>
            </div>
            <div>
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-ink/70">Work</p>
              <p className="mt-1 text-sm font-medium text-ink">Residential &amp; commercial</p>
            </div>
          </div>
          <div className="mt-7">
            <ArrowLink to="/about">About Davidson</ArrowLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Gallery() {
  return (
    <Section tone="paper">
      <SectionHead
        eyebrow="Field notes"
        title={
          <>
            The work, <em className="italic text-brand">in the field.</em>
          </>
        }
        lead="Rigs, wellheads, trenches and the ground they sit in. These are the conditions the work happens in — the details change with every property."
      />
      <div className="mt-10 grid gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((item, index) => (
          <Reveal key={item.src} delay={index * 60}>
            <figure>
              <div className="overflow-hidden rounded-lg bg-paper">
                <img
                  src={item.src}
                  alt={item.alt}
                  className={`h-[190px] w-full object-cover sm:h-[210px] ${item.position || "object-center"}`}
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-3 flex items-start gap-3">
                <span className="mt-2.5 h-px w-5 shrink-0 bg-brand" aria-hidden="true" />
                <span>
                  <span className="block text-[0.8125rem] leading-6 text-ink/70">{item.caption}</span>
                  <span className="mt-0.5 block text-[0.625rem] uppercase tracking-[0.14em] text-ink/70">{item.note}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 max-w-2xl text-xs leading-5 text-ink/70">
        Illustrative imagery only. Davidson’s own project and team photography should replace these before launch.
      </p>
    </Section>
  );
}

function ServiceArea() {
  return (
    <Section tone="white">
      <div className="grid gap-12 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:gap-16">
        <div>
          <Eyebrow>Where we work</Eyebrow>
          <h2 className="mt-4 max-w-lg text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.02] text-ink">
            Northeast Georgia and Western South Carolina.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-ink/70">
            The office is in Turnerville, Georgia, and the work follows the region around it. Coverage depends on the
            property, the access and the job — so the useful first step is a quick call with your location.
          </p>
          <div className="mt-7 flex flex-col gap-4 border-y border-line py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-1 shrink-0 text-brand" />
              <div>
                <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink/70">Turnerville office</p>
                <address className="mt-1 text-sm not-italic leading-6 text-ink/75">
                  {company.street}, {company.city}, {company.state} {company.zip}
                </address>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href={company.mapsUrl} target="_blank" rel="noreferrer" variant="outline" size="sm">
                Directions
                <ArrowUpRight size={14} />
              </Button>
              <Button href={company.phoneHref} variant="ink" size="sm">
                <Phone size={14} />
                Call us
              </Button>
            </div>
          </div>
          <p className="mt-5 text-[0.9375rem] leading-7 text-ink/70">
            <span className="font-medium text-ink">Not sure if we serve your property?</span> Call{" "}
            <a href={company.phoneHref} className="underline decoration-brand/50 underline-offset-4 hover:text-ink hover:decoration-brand">
              {company.phone}
            </a>{" "}
            with the town or address.
          </p>
        </div>

        <Reveal>
          <figure>
            <ServiceAreaArt className="aspect-[5/4]" />
            <figcaption className="mt-3 flex items-start gap-3 text-xs leading-5 text-ink/70">
              <span className="mt-2 h-px w-5 shrink-0 bg-ink/25" aria-hidden="true" />
              The region is shown generally, not as a coverage boundary. Towns and properties are confirmed by phone.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </Section>
  );
}

function Faqs() {
  return (
    <Section tone="paper">
      <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <div>
          <Eyebrow>Questions</Eyebrow>
          <h2 className="mt-4 max-w-sm text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.02] text-ink">Answers before you call.</h2>
          <p className="mt-5 max-w-sm text-base leading-7 text-ink/70">
            The questions that come up most often — about low-yield wells, pumps, geothermal and coverage.
          </p>
          <div className="mt-7">
            <ArrowLink to="/faqs">All questions</ArrowLink>
          </div>
        </div>
        <FaqList items={homeFaqs} />
      </div>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        title="Davidson Well Drilling | Water Wells, Pumps & Geothermal in Northeast Georgia"
        description="Family-owned well drilling in Turnerville, Georgia since 1973. Residential and commercial water wells, pump sales and service, hydro-fracturing for low-yield wells, geothermal vertical loops and site work across Northeast Georgia and Western South Carolina."
      />
      <Hero />
      <TrustBand />
      <ServicesOverview />
      <WaterWellFeature />
      <HydroFeature />
      <PumpFeature />
      <GeothermalFeature />
      <Process />
      <Story />
      <Gallery />
      <ServiceArea />
      <Faqs />
      <div className="bg-paper pb-0">
        <Container className="pb-0">
          <StrataRule className="h-6 w-full text-line" />
        </Container>
      </div>
      <CtaBand />
    </>
  );
}
