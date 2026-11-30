import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Droplets, Menu, Phone, X } from "lucide-react";
import {
  companyInfo,
  primaryNavLinks,
  serviceDropdownItems,
} from "../../data/navigation.js";

export default function Navbar({ variant = "solid" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesHovered, setServicesHovered] = useState(false);
  const [servicesPinned, setServicesPinned] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const servicesBtnRef = useRef(null);
  const location = useLocation();

  const isHeroOverlay = variant === "hero";
  const servicesOpen = servicesHovered || servicesPinned;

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

  return (
    <header
      className={
        isHeroOverlay
          ? "relative z-50 border-b border-white/15 bg-[#102A40]/75"
          : "sticky top-0 z-50 border-b border-[#102A40]/10 bg-white/95 backdrop-blur-md"
      }
    >
      <div className="mx-auto flex h-[78px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:gap-6 sm:px-8 lg:h-[88px] lg:gap-8 lg:px-12">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          aria-label="Davidson Well Drilling, Inc. home"
          className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7] ${
            isHeroOverlay ? "text-white" : "text-[#102A40]"
          }`}
        >
          <span
            className={`grid size-9 shrink-0 place-items-center rounded-full border ${
              isHeroOverlay
                ? "border-[#03AFF7]/65 bg-[#142B3D] text-[#03AFF7]"
                : "border-[#03AFF7]/50 bg-[#F2F8FC] text-[#008FCB]"
            }`}
          >
            <Droplets size={19} strokeWidth={1.9} />
          </span>
          <span className="font-heading text-[14px] font-extrabold tracking-[0.08em]">
            {companyInfo.shortName}
            <small
              className={`mt-[2px] block font-sans text-[8px] font-semibold tracking-[0.22em] ${
                isHeroOverlay ? "text-white/80" : "text-[#008FCB]"
              }`}
            >
              {companyInfo.subtitle}
            </small>
          </span>
        </Link>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 lg:flex"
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
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border-b-2 py-2 text-[13px] font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7] ${
                    isHeroOverlay
                      ? isServicesActive || servicesOpen
                        ? "border-[#03AFF7] text-white"
                        : "border-transparent text-white/90 hover:border-white/50 hover:text-white"
                      : isServicesActive || servicesOpen
                        ? "border-[#03AFF7] text-[#008FCB]"
                        : "border-transparent text-[#102A40]/85 hover:border-[#03AFF7]/50 hover:text-[#008FCB]"
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {servicesOpen && (
                  <div
                    id="desktop-services-menu"
                    role="region"
                    aria-label="Services submenu"
                    className="absolute left-0 top-full pt-3"
                  >
                    <div className="w-[310px] rounded-[10px] border border-[#102A40]/12 bg-white p-2.5 text-[#102A40] shadow-[0_22px_50px_rgba(16,42,64,0.18)]">
                      <div className="flex items-center justify-between border-b border-[#102A40]/10 px-3 pb-2 pt-1">
                        <span className="text-[10px] font-bold tracking-[0.14em] text-[#008FCB] uppercase">
                          Core Services
                        </span>
                        <Link
                          to="/services"
                          onClick={closeServices}
                          className="text-xs font-bold text-[#102A40] transition-colors hover:text-[#008FCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
                        >
                          All Services →
                        </Link>
                      </div>
                      <ul className="mt-1.5 space-y-0.5">
                        {serviceDropdownItems.map((item) => (
                          <li key={item.slug}>
                            <Link
                              to={item.to}
                              onClick={closeServices}
                              className="group flex items-center justify-between rounded-[6px] px-3 py-2.5 text-xs font-semibold text-[#102A40] transition-colors hover:bg-[#F2F8FC] hover:text-[#008FCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
                            >
                              <span>{item.label}</span>
                              <span className="font-mono text-[11px] font-bold tabular-nums text-[#008FCB]">
                                {item.number}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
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
                  `whitespace-nowrap shrink-0 border-b-2 py-2 text-[13px] font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7] ${
                    isHeroOverlay
                      ? isActive
                        ? "border-[#03AFF7] text-white"
                        : "border-transparent text-white/90 hover:border-white/50 hover:text-white"
                      : isActive
                        ? "border-[#03AFF7] text-[#008FCB]"
                        : "border-transparent text-[#102A40]/85 hover:border-[#03AFF7]/50 hover:text-[#008FCB]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Zone 3: Verified Phone & Primary CTA */}
        <div className="hidden shrink-0 items-center gap-5 lg:flex">
          <a
            href={companyInfo.phoneHref}
            className={`hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7] xl:inline-flex ${
              isHeroOverlay
                ? "text-white/90 hover:text-[#03AFF7]"
                : "text-[#102A40] hover:text-[#008FCB]"
            }`}
          >
            <Phone size={14} className="text-[#03AFF7]" aria-hidden="true" />
            <span className="tabular-nums">{companyInfo.phoneDisplay}</span>
          </a>

          <Link
            to="/request-estimate"
            className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-[6px] bg-[#03AFF7] px-5 py-2.5 text-xs font-extrabold tracking-[0.02em] text-white transition-colors duration-200 hover:bg-[#008FCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
          >
            <span>Request an Estimate</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          onClick={() => setMenuOpen((open) => !open)}
          className={`grid size-11 shrink-0 place-items-center rounded-[8px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] lg:hidden ${
            isHeroOverlay
              ? "border-white/35 bg-[#142B3D] text-white hover:border-[#03AFF7]"
              : "border-[#102A40]/15 bg-[#F2F8FC] text-[#102A40] hover:border-[#03AFF7]"
          }`}
        >
          {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      {menuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-78px)] overflow-y-auto border-t border-white/15 bg-[#102A40] px-4 py-5 text-white shadow-2xl sm:px-8 lg:hidden"
        >
          <div className="space-y-1">
            {primaryNavLinks.map((link) =>
              link.hasDropdown ? (
                <div key={link.label} className="rounded-[8px]">
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    aria-controls="mobile-services-submenu"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className="flex min-h-[44px] w-full items-center justify-between rounded-[8px] px-3 py-2.5 text-left text-sm font-semibold text-white transition-colors hover:bg-[#142B3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
                  >
                    <span>{link.label}</span>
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
                      className="mt-1 mb-2 space-y-1 rounded-[8px] border border-white/10 bg-[#142B3D] p-2"
                    >
                      <Link
                        to="/services"
                        onClick={() => setMenuOpen(false)}
                        className="flex min-h-[40px] items-center justify-between rounded-[6px] px-3 py-2 text-xs font-bold text-[#03AFF7] hover:bg-white/10"
                      >
                        <span>All Services Overview</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                      {serviceDropdownItems.map((item) => (
                        <Link
                          key={item.slug}
                          to={item.to}
                          onClick={() => setMenuOpen(false)}
                          className="flex min-h-[40px] items-center justify-between rounded-[6px] px-3 py-2 text-xs font-medium text-white/90 hover:bg-white/10"
                        >
                          <span>{item.label}</span>
                          <span className="font-mono text-[11px] font-bold tabular-nums text-[#03AFF7]">
                            {item.number}
                          </span>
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
                    `flex min-h-[44px] items-center rounded-[8px] px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] ${
                      isActive
                        ? "bg-[#008FCB] text-white"
                        : "text-white hover:bg-[#142B3D]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}
          </div>

          <div className="mt-4 space-y-2.5 border-t border-white/15 pt-4">
            <Link
              to="/request-estimate"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-[6px] bg-[#03AFF7] px-4 py-3 text-sm font-extrabold text-white transition-colors hover:bg-[#008FCB]"
            >
              <span>Request an Estimate</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={companyInfo.phoneHref}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] border border-white/25 px-4 py-2.5 text-xs font-bold text-white/95 hover:border-[#03AFF7]"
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
