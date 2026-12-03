import { Seo, PageHero, Section, Eyebrow, FaqList, CtaBand, AsideCard, ArrowLink } from "../components/Primitives.jsx";
import { Phone } from "../components/Icons.jsx";
import { company, faqGroups } from "../data/site.js";

export default function Faqs() {
  return (
    <>
      <Seo
        title="FAQs | Davidson Well Drilling"
        description="Answers about wells, pumps, hydro-fracturing, geothermal vertical loops, estimates and the service area from Davidson Well Drilling in Turnerville, Georgia."
      />
      <PageHero
        eyebrow="Frequently asked questions"
        title={
          <>
            Straight answers, <em className="italic text-brand">before you call.</em>
          </>
        }
        lead="What the work covers, what it does not promise, and what is worth asking about your own property. If your question isn’t here, the phone is the fastest way to an answer."
        aside={
          <AsideCard
            label="Still wondering?"
            items={["Call and describe the situation", "No service name required", "Ask what information would help"]}
            footer={
              <a href={company.phoneHref} className="flex min-h-10 items-center gap-2 font-display text-xl text-ink">
                <Phone size={17} className="text-brand" />
                {company.phone}
              </a>
            }
          />
        }
      />

      <Section tone="paper">
        <nav aria-label="FAQ topics" className="flex flex-wrap gap-2">
          {faqGroups.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="inline-flex min-h-10 items-center rounded-full border border-line bg-paper px-4 text-[0.75rem] font-medium text-ink/70 transition-colors hover:border-line hover:text-ink"
            >
              {group.label}
            </a>
          ))}
        </nav>

        <div className="mt-12 grid gap-14 lg:grid-cols-[0.62fr_1.38fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>The honest version</Eyebrow>
            <h2 className="mt-4 max-w-xs text-[clamp(1.9rem,3.4vw,2.7rem)] leading-[1.05] text-ink">
              What this site will and won’t answer.
            </h2>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-7 text-ink/70">
              Suitability, cost and schedule depend on the property. Those answers come from a conversation, not a
              webpage — and that is deliberate.
            </p>
            <div className="mt-6">
              <ArrowLink to="/contact">Ask us directly</ArrowLink>
            </div>
          </div>

          <div className="space-y-16">
            {faqGroups.map((group) => (
              <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="scroll-mt-32">
                <div className="flex items-baseline justify-between gap-6">
                  <h2 id={`${group.id}-heading`} className="font-display text-2xl leading-tight text-ink sm:text-3xl">
                    {group.label}
                  </h2>
                  <span className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink/70">
                    {group.items.length} questions
                  </span>
                </div>
                <FaqList items={group.items} className="mt-5" />
              </section>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        eyebrow="Still have a question?"
        title="Ask it in your own words."
        lead="You don’t need to know the service, the depth or the equipment. Describe the property and what’s happening, and Davidson can take it from there."
      />
    </>
  );
}
