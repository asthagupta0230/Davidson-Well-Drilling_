import { useEffect, useRef, useState } from "react";
import { Link, useRouter } from "../lib/router.jsx";
import { Logo } from "./Brand.jsx";
import { ArrowRight, ArrowUpRight, ChevronDown, Close, MapPin, Menu, Phone } from "./Icons.jsx";
import { Button } from "./Primitives.jsx";
import { company, navServices } from "../data/site.js";

const navLinks = [
  { label: "Products", to: "/products" },
  { label: "About", to: "/about" },
  { label: "FAQs", to: "/faqs" },
  { label: "Contact", to: "/contact" },
];

function UtilityStrip() {
  return (
    <div className="bg-ink text-paper">
      <div className="container-page flex min-h-11 items-center justify-between gap-3 py-1 text-[0.625rem] font-medium uppercase tracking-[0.12em] sm:gap-4 sm:text-[0.6875rem] sm:tracking-[0.15em]">
        <p className="flex min-w-0 items-center gap-2 text-paper/65">
          <MapPin size={13} className="hidden shrink-0 text-brand-bright sm:block" />
          <span className="hidden truncate sm:inline">Serving Northeast Georgia &amp; Western South Carolina since 1973</span>
          <span className="truncate text-[0.5625rem] tracking-[0.1em] sm:hidden">Northeast GA &amp; Western SC</span>
        </p>
        <a href={company.phoneHref} className="flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap text-paper/85 transition-colors hover:text-paper sm:gap-2 sm:tracking-[0.15em]">
          <Phone size={13} className="hidden shrink-0 text-brand-bright sm:block" />
          {company.phone}
        </a>
      </div>
    </div>
  );
}

function ServicesMenu({ path, onNavigate }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const openedByHover = useRef(false);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        openedByHover.current = false;
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isCurrent = path.startsWith("/services");

  return (
    <li
      ref={wrapperRef}
      className="relative"
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        openedByHover.current = true;
        setOpen(true);
      }}
      onPointerLeave={() => {
        openedByHover.current = false;
        setOpen(false);
      }}
    >
      <button
        type="button"
        className={`flex items-center gap-1.5 py-2 text-[0.8125rem] font-medium transition-colors ${
          isCurrent
            ? "text-ink underline decoration-brand decoration-2 underline-offset-8"
            : "text-ink/75 hover:text-ink"
        }`}
        aria-expanded={open}
        aria-controls="services-menu"
        aria-haspopup="true"
        onClick={() => {
          // Hover can open this menu before the click lands; that click should keep it open
          // instead of immediately closing what the pointer already revealed.
          if (openedByHover.current) {
            openedByHover.current = false;
            setOpen(true);
            return;
          }
          setOpen((value) => !value);
        }}
      >
        Services
        <ChevronDown size={14} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id="services-menu"
        className={`absolute left-1/2 top-full z-50 w-[26rem] -translate-x-1/2 pt-2 transition duration-150 ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <div className="max-h-[min(34rem,calc(100vh-8rem))] overflow-y-auto rounded-lg border border-line bg-paper p-2 shadow-[0_28px_60px_-20px_rgba(51,51,51,0.25)]">
          {navServices.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group flex items-start justify-between gap-4 rounded-md px-3 py-3 transition-colors hover:bg-paper"
              onClick={() => {
                setOpen(false);
                onNavigate();
              }}
            >
              <span>
                <span className="block font-display text-[0.9375rem] font-medium text-ink">{service.title}</span>
                <span className="mt-0.5 block text-xs leading-5 text-ink/70">{service.short}</span>
              </span>
              <ArrowRight size={15} className="mt-1 shrink-0 text-ink/70 transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
            </Link>
          ))}
          <Link
            to="/services"
            className="mt-1 flex items-center justify-between border-t border-line px-3 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink/70 transition-colors hover:text-ink hover:decoration-brand"
            onClick={() => {
              setOpen(false);
              onNavigate();
            }}
          >
            All services
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </li>
  );
}

export function SiteHeader() {
  const { path } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerOffset, setHeaderOffset] = useState(0);
  const headerRef = useRef(null);
  const panelRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const measure = () => setHeaderOffset(headerRef.current ? Math.max(0, Math.round(headerRef.current.getBoundingClientRect().bottom)) : 0);
    measure();
    window.addEventListener("resize", measure);
    panelRef.current?.focus({ preventScroll: true });
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), select, input, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("resize", measure);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>
      <UtilityStrip />
      <div ref={headerRef} className="sticky top-0 z-50">
        <header className="border-b border-line bg-paper/95 backdrop-blur-md">
          <div className="container-page flex min-h-[4.25rem] items-center justify-between gap-3 py-3 sm:min-h-[4.5rem] sm:gap-6">
            <Logo />

            <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
              <ul className="flex items-center gap-7">
                <ServicesMenu path={path} onNavigate={() => setMenuOpen(false)} />
                {navLinks.map((link) => {
                  const active = path === link.to;
                  return (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        aria-current={active ? "page" : undefined}
                        className={`py-2 text-[0.8125rem] font-medium transition-colors ${
                          active
                            ? "text-ink underline decoration-brand decoration-2 underline-offset-8"
                            : "text-ink/75 hover:text-ink"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <a
                href={company.phoneHref}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper md:hidden"
                aria-label={`Call Davidson Well Drilling at ${company.phone}`}
              >
                <Phone size={17} />
              </a>
              <span className="hidden md:inline-flex">
                <Button to="/contact" size="sm">
                  Request an Estimate
                  <ArrowUpRight size={15} />
                </Button>
              </span>
              <button
                ref={toggleRef}
                type="button"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-ink hover:text-paper lg:hidden"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                onClick={() => setMenuOpen((value) => !value)}
              >
                {menuOpen ? <Close size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </header>
      </div>

      {menuOpen && (
        <div
          ref={panelRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          tabIndex={-1}
          style={{ paddingTop: `${headerOffset}px` }}
          className="fixed inset-0 z-40 flex flex-col bg-paper outline-none lg:hidden"
        >
          <div className="container-page min-h-0 flex-1 overflow-y-auto pb-16">
            <p className="eyebrow text-ink/70">Services</p>
            <ul className="mt-4 border-t border-line">
              {navServices.map((service) => (
                <li key={service.slug} className="border-b border-line">
                  <Link
                    to={`/services/${service.slug}`}
                    className="flex min-h-14 items-center justify-between gap-4 py-3 text-base font-medium text-ink"
                    onClick={() => setMenuOpen(false)}
                  >
                    {service.title}
                    <ArrowRight size={16} className="text-ink/70" />
                  </Link>
                </li>
              ))}
              <li className="border-b border-line">
                <Link
                  to="/services"
                  className="flex min-h-12 items-center justify-between gap-4 py-3 text-sm font-semibold text-ink/70"
                  onClick={() => setMenuOpen(false)}
                >
                  All services
                  <ArrowUpRight size={15} className="text-ink/70" />
                </Link>
              </li>
            </ul>

            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-1">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="flex min-h-12 items-center text-base text-ink"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-lg border border-line bg-paper p-5">
              <p className="text-sm text-ink/70">Questions about a well, pump or project?</p>
              <a
                href={company.phoneHref}
                className="mt-2 flex min-h-12 items-center gap-2 font-display text-2xl text-ink"
              >
                <Phone size={19} className="text-brand" />
                {company.phone}
              </a>
              <p className="mt-1 text-xs text-ink/70">Northeast Georgia &amp; Western South Carolina</p>
            </div>

            <Button to="/contact" className="mt-4 w-full" onClick={() => setMenuOpen(false)}>
              Request an Estimate
              <ArrowUpRight size={16} />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
