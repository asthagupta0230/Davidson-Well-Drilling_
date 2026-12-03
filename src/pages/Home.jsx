import { Link } from "../lib/router.jsx";
import { Seo, Section, SectionHead, Eyebrow, Button, ArrowLink, Reveal, FaqList, CtaBand, Container } from "../components/Primitives.jsx";
import { Contours, GroundLoopDiagram, ServiceAreaArt, StrataRule } from "../components/Art.jsx";
import { ArrowRight, ArrowUpRight, Check, MapPin, Phone } from "../components/Icons.jsx";
import { company, gallery, homeFaqs, scenarios, trustPoints } from "../data/site.js";

const stagger = ["lg:pl-0", "lg:pl-8", "lg:pl-16", "lg:pl-0", "lg:pl-8", "lg:pl-16"];

function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <Contours className="pointer-events-none absolute -left-32 top-4 h-[620px] w-[860px] text-brand/10" />
      <div className="container-page relative grid gap-10 pb-12 pt-9 sm:pt-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-16 lg:pb-20 lg:pt-16">
        <div className="relative z-10">
          <Eyebrow>Turnerville, Georgia · Family-owned</Eyebrow>
          <h1 className="mt-5 max-w-[14ch] text-[clamp(2.45rem,5.7vw,4.9rem)] leading-[0.97] text-ink">
            Need a well, pump, or help with <em className="italic text-brand">low water yield?</em>
          </h1>
          <p className="mt-6 max-w-[48ch] text-base leading-7 text-ink/75 sm:text-[1.0625rem] sm:leading-8">
            Davidson Well Drilling helps property owners across Northeast Georgia and Western South Carolina find a
            practical next step for their well and water system.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button to="/contact" className="min-h-[3.25rem] px-7">
              Request an Estimate
              <ArrowUpRight size={17} />
            </Button>
            <ArrowLink href={company.phoneHref}>Call {company.phone}</ArrowLink>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-line pt-5">
            {["Family-owned", "Serving the region since 1973", "Residential & commercial systems"].map((item) => (
              <li key={item} className="flex items-center gap-2 text-[0.75rem] font-medium text-ink/70">
                <Check size={13} className="text-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <figure className="relative">
            <div className="overflow-hidden rounded-b-lg rounded-t-[7rem] bg-paper sm:rounded-t-[9rem]">
              <img
                src="/images/field-rig.jpg"
                alt="A truck-mounted drilling rig with its mast raised, set up on a red-brand pad among brands and misty foothill ridges."
                className="h-[300px] w-full object-cover object-[55%_45%] sm:h-[380px] lg:h-[460px]"
                fetchPriority="high"
              />
            </div>
            <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-md bg-paper/95 px-4 py-3 text-[0.6875rem] font-medium text-ink/70 backdrop-blur-sm sm:inset-x-4 sm:bottom-4 sm:text-xs">
              <span>Drilling rig set up on a foothills property</span>
              <span className="size-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
            </figcaption>
          </figure>
          <p className="absolute -left-3 top-6 hidden rounded-full border border-line bg-paper px-4 py-2 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink/70 sm:block">
            Est. 1973
          </p>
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
              <p className="text-[0.8125rem] font-semibold leading-5 text-ink">{point.label}</p>
              <p className="mt-1 text-xs leading-5 text-ink/70">{point.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Finder() {
  return (
    <Section id="start" tone="brand">
      <Contours className="pointer-events-none absolute -right-40 -top-32 h-[720px] w-[920px] text-brand-bright/15" />
      <div className="relative grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div>
          <Eyebrow light>Start here</Eyebrow>
          <h2 className="mt-4 text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1] text-paper">What brings you here?</h2>
          <p className="mt-5 max-w-sm text-base leading-7 text-paper/70">
            You don’t need to know the name of the service. Pick the sentence that sounds closest to your situation, and
            we’ll take it from there.
          </p>
          <div className="mt-8 border-t border-line/40 pt-6">
            <p className="text-sm text-paper/70">Something else, or not sure?</p>
            <a
              href={company.phoneHref}
              className="mt-1 inline-flex min-h-11 items-center gap-2.5 font-display text-2xl text-paper underline decoration-paper/20 underline-offset-8 transition-colors hover:text-paper hover:decoration-brand"
            >
              <Phone size={18} className="text-brand-bright" />
              {company.phone}
            </a>
          </div>
        </div>

        <ul className="border-t border-line/40">
          {scenarios.map((scenario, index) => (
            <li key={scenario.title} className="border-b border-line/40">
              <Link
                to={scenario.to}
                className={`group grid grid-cols-[1.9rem_1fr_auto] items-start gap-3 py-5 transition-colors sm:grid-cols-[2.5rem_1fr_auto] sm:gap-5 sm:py-6 ${stagger[index]}`}
              >
                <span className="rule-num pt-1 text-[0.6875rem] text-brand-bright">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-display text-[1.15rem] leading-snug text-paper transition-colors group-hover:text-paper sm:text-[1.4rem]">
                    {scenario.title}
                  </span>
                  <span className="mt-1 block text-[0.8125rem] leading-6 text-paper/70">{scenario.note}</span>
                </span>
                <span className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-line/50 text-paper/70 transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-paper">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function ServiceCard({ to, label, title, copy, items, image, tone = "white", className = "" }) {
  const tones = {
    white: "border border-line bg-paper",
    sand: "border border-line bg-paper",
    ink: "bg-ink text-paper",
  };
  return (
    <Link
      to={to}
      className={`group relative flex h-full flex-col overflow-hidden rounded-lg p-6 transition-colors duration-300 hover:border-brand sm:p-8 ${tones[tone]} ${className}`}
    >
      {image && (
        <div className="relative -mx-6 -mt-6 mb-6 overflow-hidden sm:-mx-8 sm:-mt-8 sm:mb-8">
          <img
            src={image.src}
            alt={image.alt}
            className={`h-[190px] w-full object-cover sm:h-[210px] ${image.position || "object-center"}`}
            loading="lazy"
          />
        </div>
      )}
      <p className={`flex items-center justify-between gap-4 text-[0.625rem] font-semibold uppercase tracking-[0.17em] ${tone === "ink" ? "text-paper/70" : "text-ink/70"}`}>
        {label}
        <ArrowUpRight
          size={16}
          className={`transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${tone === "ink" ? "text-brand-bright" : "text-brand"}`}
        />
      </p>
      <h3 className={`mt-5 font-display text-[1.6rem] leading-[1.1] sm:text-[1.85rem] ${tone === "ink" ? "text-paper" : "text-ink"}`}>
        {title}
      </h3>
      <p className={`mt-3 text-[0.9375rem] leading-7 ${tone === "ink" ? "text-paper/65" : "text-ink/70"}`}>{copy}</p>
      {items && (
        <ul className="mt-5 space-y-2">
          {items.map((item) => (
            <li key={item} className={`flex gap-2.5 text-[0.8125rem] leading-6 ${tone === "ink" ? "text-paper/70" : "text-ink/70"}`}>
              <span className={`mt-2.5 size-1 shrink-0 rounded-full ${tone === "ink" ? "bg-brand-bright" : "bg-brand"}`} />
              {item}
            </li>
          ))}
        </ul>
      )}
      <span
        className={`mt-auto inline-flex items-center gap-2 pt-6 text-[0.8125rem] font-medium ${
          tone === "ink" ? "text-paper" : "text-ink"
        }`}
      >
        Learn more
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

function ServicesOverview() {
  return (
    <Section id="services" tone="paper">
      <SectionHead
        eyebrow="Services"
        title={
          <>
            Well and water services, <em className="italic text-brand">explained clearly.</em>
          </>
        }
        lead="Broad enough to cover a whole property, specific enough to tell you what each part of the work is for. Start with the service that matches your situation."
        action={<ArrowLink to="/services">All services</ArrowLink>}
      />

      <div className="mt-10 grid gap-4 sm:mt-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <Link
            to="/services/water-wells"
            className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-paper"
          >
            <div className="relative overflow-hidden">
              <img
                src="/images/well-head.jpg"
                alt="A steel wellhead and casing in grass beside a gravel drive, with coiled pipe and a service truck in the background."
                className="h-[200px] w-full object-cover object-[50%_62%] transition-transform duration-700 group-hover:scale-[1.02] sm:h-[220px]"
                loading="lazy"
              />
              <p className="absolute left-4 top-4 rounded-full bg-paper/95 px-3.5 py-1.5 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink/70">
                Residential &amp; commercial
              </p>
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="flex items-center justify-between gap-4 text-[0.625rem] font-semibold uppercase tracking-[0.17em] text-ink/70">
                Water wells &amp; systems
                <ArrowUpRight size={16} className="text-brand transition-transform group-hover:-translate-y-0.5" />
              </p>
              <h3 className="mt-4 font-display text-[1.7rem] leading-[1.1] text-ink sm:text-[2.1rem]">
                A reliable supply, from the first hole to the system in the house.
              </h3>
              <p className="mt-3 max-w-xl text-[0.9375rem] leading-7 text-ink/70">
                Drilled water wells and well systems for homes and businesses, with the pump, controls and piping that
                make the well useful. The scope is explained before the work begins.
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.8125rem] font-medium text-ink">
                Water wells &amp; well systems <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </Reveal>

        <Reveal delay={80} className="lg:col-span-5">
          <ServiceCard
            to="/services/pumps"
            label="Pumps & service"
            title="Pump sales, service, and the equipment around them."
            copy="Submersible pumps and pump service for systems that have stopped, slowed down, or need attention."
            items={["Pump sales and service", "Franklin Electric submersible pumps", "Pressure and control equipment"]}
            image={{
              src: "/images/pump-equipment.jpg",
              alt: "A submersible pump on a pallet beside a pressure tank and control box, with a service truck behind.",
              position: "object-[50%_58%]",
            }}
            tone="sand"
          />
        </Reveal>

        <Reveal delay={40} className="lg:col-span-4">
          <ServiceCard
            to="/services/site-work"
            label="Site work & closure"
            title="Trenching, excavating, and well abandonment."
            copy="The ground work around a well — line trenches, site excavation, and permanently closing a well that is no longer in use."
          />
        </Reveal>

        <Reveal delay={120} className="lg:col-span-8">
          <ServiceCard
            to="/services/hydro-fracturing"
            label="Low-yield wells"
            title="Before you drill again, ask about the well you have."
            copy="Hydro-fracturing is a service for existing wells that are producing less water. It isn’t right for every well, and it isn’t a guaranteed fix — but it may be worth a conversation before a new well is planned."
            tone="ink"
          />
        </Reveal>
      </div>

      <div className="mt-4 flex flex-col gap-4 rounded-lg border border-line px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-sm leading-6 text-ink/70">
          <span className="font-medium text-ink">Geothermal vertical loops.</span> Drilling and down-hole installation,
          working alongside your HVAC contractor.
        </p>
        <ArrowLink to="/services/geothermal">Explore geothermal</ArrowLink>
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
    <Section tone="white">
      <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-16">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-lg">
            <img
              src="/images/ridges.jpg"
              alt="Layered blue-green ridges of the Appalachian foothills fading into morning fog in Northeast Georgia."
              className="h-[280px] w-full object-cover object-center sm:h-[360px] lg:h-[400px]"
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
      <Finder />
      <ServicesOverview />
      <HydroFeature />
      <Process />
      <GeothermalFeature />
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
