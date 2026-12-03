import { Seo, PageHero, Section, Eyebrow, ArrowLink, CtaBand } from "../components/Primitives.jsx";
import { company } from "../data/site.js";

const sections = [
  {
    title: "The estimate form",
    body: [
      "The estimate form on this site does not send data to a server. It opens your own email application with the details you entered, so you can review the message and send it yourself.",
      "Nothing you type into the form is stored by this website. If you send the email, Davidson receives it as an ordinary email — including your name, contact details and anything you chose to include.",
    ],
  },
  {
    title: "What this site does not do",
    body: [
      "This site does not create accounts, take payments, set advertising cookies, or run analytics or tracking scripts. It does not sell or share visitor information.",
      "The site loads its typefaces from Google Fonts. That request is made to Google’s servers to deliver the font files.",
    ],
  },
  {
    title: "Server and hosting records",
    body: [
      "The service that hosts this website may keep standard technical logs — such as an IP address, browser type and the page requested — as part of serving and securing the site.",
    ],
  },
  {
    title: "If you call or email",
    body: [
      "Information you share by phone or email is handled by Davidson Well Drilling as a business record. Ask the company directly if you would like to know how a particular message or record is kept.",
    ],
  },
  {
    title: "Before launch",
    body: [
      "This notice describes the website as it is currently built. Davidson should review it, add any business-specific details, and confirm it matches how the company handles inquiries before the site is published.",
    ],
  },
];

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy | Davidson Well Drilling"
        description="How the Davidson Well Drilling website handles information: the estimate form prepares an email in your own email app, and the site does not use analytics or advertising cookies."
      />
      <PageHero
        eyebrow="Privacy"
        title="What happens to what you share."
        lead="A short, plain description of how this website handles information — and what it deliberately does not do."
      />

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>The short version</Eyebrow>
            <p className="mt-4 max-w-xs font-display text-2xl leading-snug text-ink">
              The form prepares an email. The site itself doesn’t keep it.
            </p>
            <div className="mt-6">
              <ArrowLink href={company.phoneHref}>Call {company.phone}</ArrowLink>
            </div>
          </div>

          <div className="max-w-2xl">
            {sections.map((section, index) => (
              <section key={section.title} className="border-t border-line py-8 first:border-t-0 first:pt-0">
                <div className="flex items-baseline gap-4">
                  <span className="rule-num text-[0.625rem] text-ink">{String(index + 1).padStart(2, "0")}</span>
                  <h2 className="font-display text-xl leading-snug text-ink sm:text-2xl">{section.title}</h2>
                </div>
                <div className="mt-3 space-y-3 pl-0 sm:pl-9">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="text-[0.9375rem] leading-7 text-ink/70">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}

            <div className="mt-4 rounded-lg border border-line bg-paper p-6">
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink/70">Questions about privacy</p>
              <p className="mt-2 text-[0.9375rem] leading-7 text-ink/70">
                Call{" "}
                <a href={company.phoneHref} className="font-medium text-ink underline decoration-line underline-offset-4">
                  {company.phone}
                </a>{" "}
                or email{" "}
                <a href={`mailto:${company.email}`} className="break-all font-medium text-ink underline decoration-line underline-offset-4">
                  {company.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand
        eyebrow="Privacy"
        title="Prefer to keep it to a phone call?"
        lead="That works too. Call and describe the property and the issue; nothing needs to be typed into a form."
      />
    </>
  );
}
