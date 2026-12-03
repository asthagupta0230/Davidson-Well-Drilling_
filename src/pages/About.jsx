import { Seo, PageHero, Section, SectionHead, Eyebrow, ArrowLink, Reveal, CtaBand, AsideCard } from "../components/Primitives.jsx";
import { Contours, StrataRule } from "../components/Art.jsx";
import { ArrowUpRight, MapPin, Phone } from "../components/Icons.jsx";
import { company, navServices } from "../data/site.js";
import { Link } from "../lib/router.jsx";

const values = [
  {
    title: "Plain answers",
    copy: "If a different option makes more sense — a service, a new well, a contractor — we say so. The first conversation is for working that out.",
  },
  {
    title: "Local, and staying local",
    copy: "The company works the region it lives in. The ground, the weather and the properties are familiar because the work has been here since 1973.",
  },
  {
    title: "One team for the ground work",
    copy: "Wells, pumps, loops, trenches and closures sit with the same company, so a project doesn’t stop at the edge of one trade.",
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Davidson Well Drilling | Turnerville, Georgia"
        description="Davidson Well Drilling is a family-owned well drilling company in Turnerville, Georgia, serving Northeast Georgia and Western South Carolina since 1973."
      />
      <PageHero
        eyebrow="About Davidson"
        title={
          <>
            The same ground, <em className="italic text-brand">since 1973.</em>
          </>
        }
        lead="A family-owned well drilling company based in Turnerville, Georgia, working across Northeast Georgia and Western South Carolina."
        aside={
          <AsideCard
            label="The company"
            items={["Family-owned", "Based in Turnerville, GA", "Serving the region since 1973", "Residential & commercial work"]}
            footer={<ArrowLink href={company.phoneHref}>Call {company.phone}</ArrowLink>}
          />
        }
      />

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <Reveal>
            <figure>
              <div className="overflow-hidden rounded-lg">
                <img
                  src="/images/ridges.jpg"
                  alt="Layered ridges of the Appalachian foothills in Northeast Georgia fading into morning fog."
                  className="h-[260px] w-full object-cover object-center sm:h-[340px]"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-3 flex items-start gap-3 text-xs leading-5 text-ink/70">
                <span className="mt-2 h-px w-5 shrink-0 bg-brand" aria-hidden="true" />
                The foothills around Turnerville, where the company has worked for more than fifty years.
              </figcaption>
            </figure>
          </Reveal>
          <div>
            <Eyebrow>The story</Eyebrow>
            <h2 className="mt-4 max-w-lg text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.03] text-ink">
              Started here. Still here.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-ink/70">
              Davidson Well Drilling began serving Northeast Georgia and Western South Carolina in 1973. More than fifty
              years later it is still a family-owned company, still based in Turnerville, and still doing the work that
              keeps a property supplied with water.
            </p>
            <p className="mt-4 max-w-lg text-base leading-7 text-ink/70">
              The services have grown around that work — residential and commercial wells, pumps, hydro-fracturing for
              low-yield wells, geothermal vertical loops, trenching, excavating and well abandonment. What has stayed the
              same is the practical relationship with the people who call: some are building, some are repairing, some
              are trying to understand a well that has stopped behaving.
            </p>
            <StrataRule className="mt-7 h-5 w-full text-line" />
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <Eyebrow>How we work</Eyebrow>
            <h2 className="mt-4 max-w-sm text-[clamp(2rem,3.8vw,3rem)] leading-[1.04] text-ink">
              Experience, without the performance.
            </h2>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-7 text-ink/70">
              A long history in one region is worth something only if it makes the next conversation more useful.
            </p>
          </div>
          <div className="border-t border-line">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 50} className="grid gap-3 border-b border-line py-7 sm:grid-cols-[3rem_1fr] sm:gap-6">
                <span className="rule-num text-xs text-ink">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-xl leading-snug text-ink sm:text-2xl">{value.title}</h3>
                  <p className="mt-2 max-w-xl text-[0.9375rem] leading-7 text-ink/70">{value.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <Eyebrow>1973 → today</Eyebrow>
            <h2 className="mt-4 max-w-md text-[clamp(2rem,3.8vw,3rem)] leading-[1.04] text-ink">
              A short timeline, with room left for the details.
            </h2>
            <p className="mt-5 max-w-md text-[0.9375rem] leading-7 text-ink/70">
              A family company doesn’t stay in one place for fifty years without learning the ground and the people on
              it. The work has broadened; the base has not.
            </p>
          </div>
          <ol className="border-t border-line">
            <li className="grid gap-2 border-b border-line py-6 sm:grid-cols-[7rem_1fr] sm:gap-6">
              <span className="font-display text-3xl leading-none text-brand">1973</span>
              <p className="text-[0.9375rem] leading-7 text-ink/70">
                Davidson Well Drilling begins serving Northeast Georgia and Western South Carolina from Turnerville,
                Georgia.
              </p>
            </li>
            <li className="grid gap-2 border-b border-line py-6 sm:grid-cols-[7rem_1fr] sm:gap-6">
              <span className="font-display text-3xl leading-none text-brand">Today</span>
              <p className="text-[0.9375rem] leading-7 text-ink/70">
                A family-owned company working on residential and commercial wells, pump sales and service,
                hydro-fracturing, geothermal vertical loops, trenching, excavation and well abandonment.
              </p>
            </li>
          </ol>
        </div>
        <Contours className="pointer-events-none absolute -right-32 -top-20 h-96 w-[520px] text-brand/10" />
      </Section>

      <Section tone="paper">
        <SectionHead
          eyebrow="Where we work"
          title="Northeast Georgia and Western South Carolina."
          lead="The office is in Turnerville, Georgia. Coverage depends on the property, access and the work, so call with the location to confirm availability."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-line bg-paper p-6">
            <MapPin size={20} className="text-brand" />
            <h3 className="mt-4 font-display text-xl text-ink">Turnerville office</h3>
            <address className="mt-2 text-[0.875rem] not-italic leading-6 text-ink/70">
              {company.street}
              <br />
              {company.city}, {company.state} {company.zip}
            </address>
            <a
              href={company.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-[0.8125rem] font-medium text-ink underline decoration-line underline-offset-4 hover:text-ink hover:decoration-brand"
            >
              Get directions
              <ArrowUpRight size={13} />
            </a>
          </div>
          <div className="rounded-lg bg-ink p-6 text-paper">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-brand-bright">Call the team</p>
            <a href={company.phoneHref} className="mt-3 flex items-center gap-2 font-display text-2xl text-paper">
              <Phone size={18} className="text-brand-bright" />
              {company.phone}
            </a>
            <p className="mt-2 text-sm text-paper/70">Toll-free {company.tollFree}</p>
            <a href={`mailto:${company.email}`} className="mt-4 block break-all text-[0.8125rem] text-paper/70 underline underline-offset-4">
              {company.email}
            </a>
          </div>
          <div className="rounded-lg border border-line p-6">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink/70">Services</p>
            <ul className="mt-3 space-y-1.5">
              {navServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="flex min-h-8 items-center text-[0.8125rem] text-ink/70 transition-colors hover:text-ink hover:decoration-brand"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CtaBand
        eyebrow="About Davidson"
        title="A conversation is still the best place to start."
        lead="Tell us about the property and what you’re dealing with. The team has been answering these questions in this region for a long time."
      />
    </>
  );
}
