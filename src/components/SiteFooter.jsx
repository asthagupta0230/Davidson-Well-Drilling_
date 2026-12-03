import { Link } from "../lib/router.jsx";
import { Logo } from "./Brand.jsx";
import { Mail, MapPin, Phone } from "./Icons.jsx";
import { company, navServices } from "../data/site.js";

const companyLinks = [
  { label: "Services", to: "/services" },
  { label: "Products", to: "/products" },
  { label: "About Davidson", to: "/about" },
  { label: "FAQs", to: "/faqs" },
  { label: "Contact", to: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-12">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-6 text-paper/70">
              Family-owned well drilling and water systems, based in Turnerville, Georgia. Serving Northeast Georgia and
              Western South Carolina since 1973.
            </p>
            <a
              href={company.phoneHref}
              className="mt-6 inline-flex min-h-11 items-center gap-2.5 font-display text-xl text-paper transition-colors hover:text-brand-bright"
            >
              <Phone size={17} className="text-brand-bright" />
              {company.phone}
            </a>
          </div>

          <nav aria-label="Footer services">
            <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.17em] text-paper/65">Services</h2>
            <ul className="mt-4 space-y-1">
              {navServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="flex min-h-11 items-center text-sm leading-6 text-paper/75 transition-colors hover:text-paper"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer company pages">
            <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.17em] text-paper/65">Company</h2>
            <ul className="mt-4 space-y-1">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="flex min-h-11 items-center text-sm leading-6 text-paper/75 transition-colors hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/privacy" className="flex min-h-11 items-center text-sm leading-6 text-paper/75 transition-colors hover:text-paper">
                  Privacy
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.17em] text-paper/65">Office</h2>
            <address className="mt-4 space-y-1 text-sm not-italic leading-6 text-paper/75">
              <p>{company.street}</p>
              <p>
                {company.city}, {company.state} {company.zip}
              </p>
              <p className="text-paper/70">Mail: {company.mailing}</p>
            </address>
            <div className="mt-4 space-y-2">
              <a
                href={company.phoneHref}
                className="flex min-h-11 items-center gap-2 text-sm text-paper/75 transition-colors hover:text-paper"
              >
                <Phone size={14} className="text-brand-bright" />
                {company.phone}
              </a>
              <a
                href={company.tollFreeHref}
                className="flex min-h-11 items-center gap-2 text-sm text-paper/75 transition-colors hover:text-paper"
              >
                <Phone size={14} className="text-brand-bright" />
                Toll-free {company.tollFree}
              </a>
              <a
                href={`mailto:${company.email}`}
                className="flex min-h-11 items-center gap-2 break-all text-sm text-paper/75 transition-colors hover:text-paper"
              >
                <Mail size={14} className="shrink-0 text-brand-bright" />
                {company.email}
              </a>
              <a
                href={company.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center gap-2 text-sm text-paper/75 transition-colors hover:text-paper"
              >
                <MapPin size={14} className="text-brand-bright" />
                Get directions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line/40 pt-6 text-[0.75rem] leading-5 text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {company.legalName}. All rights reserved.</p>
          <p className="max-w-md sm:text-right">
            Photography is illustrative and does not depict specific Davidson projects. Details to be confirmed before launch.
          </p>
        </div>
      </div>
    </footer>
  );
}
