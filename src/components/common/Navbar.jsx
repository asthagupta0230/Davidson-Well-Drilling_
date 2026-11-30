import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Droplets, Menu, Phone, X } from "lucide-react";
import {
  companyInfo,
  primaryNavLinks,
  serviceDropdownItems,
} from "../../data/navigation.js";

function BrandMark({ overlay }) {
  return (
    <span
      className={`relative grid size-10 shrink-0 place-items-center rounded-full ${
        overlay ? "text-[#8CE0FF]" : "text-[#008FCB]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-full border ${
          overlay ? "border-[#03AFF7]/45" : "border-[#03AFF7]/35"
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute inset-[3px] rounded-full ${
          overlay
            ? "bg-[radial-gradient(circle_at_32%_24%,rgba(3,175,247,.45),rgba(10,34,51,.92))]"
            : "bg-[radial-gradient(circle_at_32%_24%,rgba(3,175,247,.20),rgba(242,248,252,1))]"
        }`}
      />
      <Droplets size={18} strokeWidth={1.85} className="relative" />
    </span>
  );
}

export default function Navbar({ variant = "solid" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesHovered, setServicesHovered] = useState(false);
  const [servicesPinned, setServicesPinned] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const servicesBtnRef = useRef(null);
  const location = useLocation();

  const isHeroOverlay = variant === "hero";
  const isPageOverlay = variant === "overlay";
  const servicesOpen = servicesHovered || servicesPinned;

  /* Fixed overlay headers turn solid once the hero has scrolled away. */
  useEffect(() => {
    if (!isPageOverlay) return undefined;

    let frame = 0;
    const read = () => {
      frame = 0;
      setScrolled(window.scrollY > 28);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [isPageOverlay]);

  const onDark = isHeroOverlay || (isPageOverlay && !scrolled);

  const closeServices = () => {
    setServicesHovered(false);
    setServicesPinned(false);
  };

  useEffect(() => {
    setMenuOpen(false);
    setServicesHovered(false);
    setServicesPinned(false);
    setMobileServicesOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        closeServices();
      }
    }

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        if (servicesOpen) {
          closeServices();
          servicesBtnRef.current?.focus();
        }
        if (menuOpen) {
          setMenuOpen(false);
        }
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [servicesOpen, menuOpen]);

  const isServicesActive = location.pathname.startsWith("/services");

  const handleServicesToggle = () => {
    if (servicesPinned) {
      closeServices();
    } else {
      setServicesPinned(true);
    }
  };

  const handleServicesKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setServicesPinned(true);
    } else if (e.key === "Escape") {
      closeServices();
    }
  };

  const headerClass = isHeroOverlay
    ? "relative z-50"
    : isPageOverlay
      ? `fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled
            ? "border-b border-[#102A40]/10 bg-white/95 shadow-[0_14px_36px_-28px_rgba(16,42,64,0.55)] backdrop-blur-xl before:absolute before:inset-x-0 before:top-0 before:h-[2px] before:bg-[linear-gradient(90deg,#03AFF7_0%,#8CE0FF_42%,#008FCB_100%)]"
            : "border-b border-transparent bg-transparent"
        }`
      : "sticky top-0 z-50 border-b border-[#102A40]/10 bg-white/95 shadow-[0_12px_34px_-26px_rgba(16,42,64,0.5)] backdrop-blur-xl before:absolute before:inset-x-0 before:top-0 before:h-[2px] before:bg-[linear-gradient(90deg,#03AFF7_0%,#8CE0FF_42%,#008FCB_100%)]";

  const linkShell =
    "group relative inline-flex shrink-0 items-center gap-1.5 py-2 text-[10.5px] font-extrabold tracking-[0.16em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7] xl:text-[11px]";

  const underline = (active, overlay) =>
    `pointer-events-none absolute inset-x-0 -bottom-[3px] h-[2px] origin-left rounded-full transition-[transform,opacity] duration-300 ${
      active
        ? "scale-x-100 opacity-100"
        : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
    } ${
      overlay
        ? "bg-[#8CE0FF] shadow-[0_0_12px_rgba(140,224,255,0.6)]"
        : "bg-[#03AFF7] shadow-[0_1px_8px_rgba(3,175,247,0.45)]"
    }`;

  return (
    <header className={headerClass}>
      {onDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[152px] bg-[linear-gradient(180deg,rgba(6,20,32,0.88)_0%,rgba(6,20,32,0.58)_48%,rgba(6,20,32,0.14)_80%,rgba(6,20,32,0)_100%)]"
        />
      )}

      <div className="relative mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-4 px-4 sm:gap-6 sm:px-8 lg:h-[88px] lg:gap-8 lg:px-12">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          aria-label="Davidson Well Drilling, Inc. home"
          className={`flex shrink-0 items-center gap-3 whitespace-nowrap rounded-md py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7] ${
            onDark ? "text-white" : "text-[#102A40]"
          }`}
        >
          <BrandMark overlay={onDark} />
          <span className="leading-none">
            <span className="block font-heading text-[13px] font-extrabold tracking-[0.13em] sm:text-[14px]">
              {companyInfo.shortName}
            </span>
            <small
              className={`mt-1.5 block font-sans text-[7.5px] font-bold tracking-[0.26em] ${
                onDark ? "text-white/55" : "text-[#008FCB]"
              }`}
            >
              {companyInfo.subtitle}
            </small>
          </span>
        </Link>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 lg:absolute lg:top-1/2 lg:left-1/2 lg:flex lg:-translate-x-1/2 lg:-translate-y-1/2 xl:gap-8"
        >
          {primaryNavLinks.map((link) =>
            link.hasDropdown ? (
              <div
                key={link.label}
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setServicesHovered(true)}
                onMouseLeave={() => setServicesHovered(false)}
              >
                <button
                  ref={servicesBtnRef}
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  aria-controls="desktop-services-menu"
                  onClick={handleServicesToggle}
                  onKeyDown={handleServicesKeyDown}
                  className={`${linkShell} ${
                    onDark
                      ? isServicesActive || servicesOpen
                        ? "text-white"
                        : "text-white/70 hover:text-white"
                      : isServicesActive || servicesOpen
                        ? "text-[#008FCB]"
                        : "text-[#102A40]/70 hover:text-[#008FCB]"
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronDown
                    size={13}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={underline(isServicesActive || servicesOpen, onDark)}
                  />
                </button>

                {servicesOpen && (
                  <div
                    id="desktop-services-menu"
                    role="region"
                    aria-label="Services submenu"
                    className="absolute top-full left-0 pt-4"
                  >
                    <div className="w-[344px] overflow-hidden rounded-[6px] border border-[#102A40]/12 bg-white p-2 text-[#102A40] shadow-[0_28px_60px_-20px_rgba(16,42,64,0.35)]">
                      <div className="flex items-center justify-between border-b border-[#102A40]/10 px-3 pt-2 pb-2.5">
                        <span className="text-[9px] font-extrabold tracking-[0.18em] text-[#008FCB] uppercase">
                          Core services
                        </span>
                        <Link
                          to="/services"
                          onClick={closeServices}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#102A40] transition-colors hover:text-[#008FCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
                        >
                          All
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </Link>
                      </div>
                      <ul className="mt-1.5">
                        {serviceDropdownItems.map((item) => (
                          <li key={item.slug}>
                            <Link
                              to={item.to}
                              onClick={closeServices}
                              className="group flex items-center gap-3 rounded-[4px] px-3 py-2.5 text-xs font-semibold text-[#102A40] transition-colors hover:bg-[#F2F8FC] hover:text-[#008FCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
                            >
                              <span className="font-mono text-[10px] font-bold text-[#03AFF7] tabular-nums">
                                {item.number}
                              </span>
                              <span className="flex-1">{item.label}</span>
                              <ArrowUpRight
                                size={13}
                                aria-hidden="true"
                                className="text-[#102A40]/25 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#008FCB]"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-2 flex items-center justify-between gap-3 border-t border-[#102A40]/10 px-3 pt-2.5 pb-1">
                        <span className="text-[8px] font-extrabold tracking-[0.18em] text-[#142B3D]/40 uppercase">
                          Est. 1973 · NE Georgia
                        </span>
                        <a
                          href={companyInfo.phoneHref}
                          className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#102A40] tabular-nums transition-colors hover:text-[#008FCB]"
                        >
                          <Phone size={11} aria-hidden="true" className="text-[#03AFF7]" />
                          {companyInfo.phoneDisplay}
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `${linkShell} ${
                    onDark
                      ? isActive
                        ? "text-white"
                        : "text-white/70 hover:text-white"
                      : isActive
                        ? "text-[#008FCB]"
                        : "text-[#102A40]/70 hover:text-[#008FCB]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={underline(isActive, onDark)}
                    />
                  </>
                )}
              </NavLink>
            ),
          )}
        </nav>

        {/* Zone 3: Verified Phone & Primary CTA */}
        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <a
            href={companyInfo.phoneHref}
            className={`group hidden flex-col items-end gap-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7] xl:flex ${
              onDark ? "text-white" : "text-[#102A40]"
            }`}
          >
            <span
              className={`text-[8px] font-extrabold tracking-[0.2em] uppercase transition-colors group-hover:text-[#03AFF7] ${
                onDark ? "text-white/45" : "text-[#102A40]/45"
              }`}
            >
              Call the office
            </span>
            <span className="text-xs font-bold tabular-nums transition-colors group-hover:text-[#03AFF7]">
              {companyInfo.phoneDisplay}
            </span>
          </a>

          <Link
            to="/request-estimate"
            className={`group inline-flex min-h-[44px] shrink-0 items-center gap-3 rounded-[4px] py-2 pr-2 pl-5 text-[11px] font-extrabold tracking-[0.02em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] ${
              onDark
                ? "border border-white/25 bg-white/[0.06] text-white backdrop-blur-md hover:-translate-y-0.5 hover:border-[#8CE0FF]/70 hover:bg-white/[0.12] hover:text-[#8CE0FF]"
                : "bg-[#03AFF7] text-[#102A40] shadow-[0_14px_30px_-14px_rgba(3,175,247,0.85)] hover:-translate-y-0.5 hover:bg-[#8CE0FF]"
            }`}
          >
            <span className="whitespace-nowrap">Request an Estimate</span>
            <span
              className={`grid size-7 place-items-center rounded-[3px] transition-transform duration-300 group-hover:rotate-45 ${
                onDark
                  ? "bg-[#03AFF7] text-[#08202F]"
                  : "bg-[#0A2233] text-[#8CE0FF]"
              }`}
            >
              <ArrowUpRight size={14} aria-hidden="true" />
            </span>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          onClick={() => setMenuOpen((open) => !open)}
          className={`grid size-11 shrink-0 place-items-center rounded-[4px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] lg:hidden ${
            onDark
              ? "border-white/25 bg-white/[0.06] text-white backdrop-blur-md hover:border-[#8CE0FF]"
              : "border-[#102A40]/15 bg-[#F2F8FC] text-[#102A40] hover:border-[#03AFF7]"
          }`}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      {menuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/10 bg-[#0A2233] px-4 py-5 text-white shadow-2xl sm:px-8 lg:hidden"
        >
          <div className="space-y-1">
            {primaryNavLinks.map((link, index) =>
              link.hasDropdown ? (
                <div key={link.label} className="rounded-[4px]">
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    aria-controls="mobile-services-submenu"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className="flex min-h-[48px] w-full items-center justify-between rounded-[4px] border-b border-white/8 px-1 py-3 text-left text-sm font-bold text-white transition-colors hover:text-[#8CE0FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className="font-mono text-[10px] text-[#03AFF7]">
                        0{index + 1}
                      </span>
                      {link.label}
                    </span>
                    <ChevronDown
                      size={17}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {mobileServicesOpen && (
                    <div
                      id="mobile-services-submenu"
                      className="mt-2 mb-3 space-y-1 rounded-[4px] border border-white/10 bg-[#102A40] p-2"
                    >
                      <Link
                        to="/services"
                        onClick={() => setMenuOpen(false)}
                        className="flex min-h-[40px] items-center justify-between rounded-[3px] px-3 py-2 text-xs font-bold text-[#8CE0FF] hover:bg-white/8"
                      >
                        <span>All Services Overview</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                      {serviceDropdownItems.map((item) => (
                        <Link
                          key={item.slug}
                          to={item.to}
                          onClick={() => setMenuOpen(false)}
                          className="flex min-h-[40px] items-center gap-3 rounded-[3px] px-3 py-2 text-xs font-medium text-white/90 hover:bg-white/8"
                        >
                          <span className="font-mono text-[10px] text-[#03AFF7]">
                            {item.number}
                          </span>
                          <span className="flex-1">{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center gap-3 border-b border-white/8 px-1 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] ${
                      isActive ? "text-[#8CE0FF]" : "text-white hover:text-[#8CE0FF]"
                    }`
                  }
                >
                  <span className="font-mono text-[10px] text-[#03AFF7]">
                    0{index + 1}
                  </span>
                  {link.label}
                </NavLink>
              ),
            )}
          </div>

          <div className="mt-5 space-y-2.5">
            <Link
              to="/request-estimate"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] bg-[#03AFF7] px-4 py-3 text-sm font-extrabold text-[#102A40] transition-colors hover:bg-[#8CE0FF]"
            >
              <span>Request an Estimate</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={companyInfo.phoneHref}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-[4px] border border-white/20 px-4 py-2.5 text-xs font-bold text-white/95 transition-colors hover:border-[#03AFF7]"
            >
              <Phone size={14} className="text-[#03AFF7]" aria-hidden="true" />
              <span className="tabular-nums">{companyInfo.phoneDisplay}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
