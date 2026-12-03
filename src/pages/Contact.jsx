import { Seo, PageHero, Section, Eyebrow, Button, ArrowLink, AsideCard, CtaBand } from "../components/Primitives.jsx";
import { EstimateForm } from "../components/EstimateForm.jsx";
import { Contours } from "../components/Art.jsx";
import { Mail, MapPin, Phone } from "../components/Icons.jsx";
import { company } from "../data/site.js";

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact & Request an Estimate | Davidson Well Drilling"
        description="Call (706) 754-6033 or request an estimate for well drilling, pumps, hydro-fracturing, geothermal loops or site work in Northeast Georgia and Western South Carolina."
      />
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let’s talk about <em className="italic text-brand">your well.</em>
          </>
        }
        lead="Tell us where the property is and what’s going on. If you don’t know which service you need, say so — that’s a normal place to start."
        aside={
          <AsideCard
            label="Talk to a person"
            items={[company.phone, `Toll-free ${company.tollFree}`, company.email, "Turnerville, Georgia"]}
            footer={<ArrowLink href={company.phoneHref}>Call Davidson now</ArrowLink>}
          />
        }
      />

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Eyebrow>Estimate request</Eyebrow>
            <h2 className="mt-4 max-w-lg text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.04] text-ink">
              A few details, then a conversation.
            </h2>
            <p className="mt-4 max-w-lg text-[0.9375rem] leading-7 text-ink/70">
              Share what you know. The form prepares an email to Davidson — you can review it before it sends. Nothing is
              submitted to this website.
            </p>
            <div className="mt-8 rounded-lg border border-line bg-paper p-5 sm:p-7">
              <EstimateForm />
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-lg bg-ink p-6 text-paper sm:p-7">
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-brand-bright">Rather call?</p>
              <a
                href={company.phoneHref}
                className="mt-3 flex min-h-11 items-center gap-2.5 font-display text-[1.75rem] leading-tight text-paper transition-colors hover:text-paper"
              >
                <Phone size={19} className="text-brand-bright" />
                {company.phone}
              </a>
              <p className="mt-1 text-sm text-paper/70">Toll-free {company.tollFree}</p>
              <a
                href={`mailto:${company.email}`}
                className="mt-5 flex min-h-11 items-center gap-2 break-all text-[0.8125rem] text-paper/70 underline decoration-paper/20 underline-offset-4 transition-colors hover:text-paper"
              >
                <Mail size={14} className="shrink-0 text-brand-bright" />
                {company.email}
              </a>
              <p className="mt-5 border-t border-line/40 pt-4 text-[0.75rem] leading-6 text-paper/70">
                Coverage depends on the property, access and the work. Call with the location to confirm availability.
              </p>
            </div>

            <div className="rounded-lg border border-line bg-paper p-6 sm:p-7">
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink/70">Helpful to include</p>
              <ul className="mt-4 space-y-2.5">
                {[
                  "Property location or ZIP code",
                  "What the water serves — home, business or land",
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

            <div className="rounded-lg border border-line p-6 sm:p-7">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-brand" />
                <div>
                  <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink/70">Turnerville office</p>
                  <address className="mt-2 text-[0.875rem] not-italic leading-6 text-ink/70">
                    {company.street}
                    <br />
                    {company.city}, {company.state} {company.zip}
                  </address>
                  <p className="mt-1 text-[0.75rem] leading-5 text-ink/70">Mail: {company.mailing}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button href={company.mapsUrl} target="_blank" rel="noreferrer" size="sm" variant="outline">
                  Get directions
                </Button>
                <Button href={company.phoneHref} size="sm" variant="ink">
                  <Phone size={14} />
                  Call
                </Button>
              </div>
            </div>
          </aside>
        </div>
        <Contours className="pointer-events-none absolute -left-32 bottom-0 h-80 w-[520px] text-brand/10" />
      </Section>

      <CtaBand
        eyebrow="Service area"
        title="Not sure if we serve your property?"
        lead="Northeast Georgia and Western South Carolina is the region. The specific answer depends on the property — call with the town or address and ask."
      />
    </>
  );
}
