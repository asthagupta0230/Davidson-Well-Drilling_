import { Seo, Section, Eyebrow, Button, ArrowLink } from "../components/Primitives.jsx";
import { Contours } from "../components/Art.jsx";
import { company } from "../data/site.js";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found | Davidson Well Drilling" description="The page you were looking for could not be found." />
      <Section tone="paper">
        <Contours className="pointer-events-none absolute -right-24 top-0 h-[520px] w-[720px] text-brand/10" />
        <div className="container-page relative max-w-2xl">
          <Eyebrow>Page not found</Eyebrow>
          <h1 className="mt-4 text-[clamp(2.4rem,5.4vw,4rem)] leading-[1] text-ink">
            That page isn’t here. <em className="italic text-brand">The well still is.</em>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-ink/70">
            The link may be out of date. Start with the services, or call Davidson and describe what you’re looking for.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to="/services">Browse services</Button>
            <ArrowLink href={company.phoneHref}>Call {company.phone}</ArrowLink>
            <ArrowLink to="/">Back to home</ArrowLink>
          </div>
        </div>
      </Section>
    </>
  );
}
