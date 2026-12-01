import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Drill,
  Droplets,
  Gauge,
  MapPin,
  Menu,
  Phone,
  ThermometerSun,
  Wrench,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ShaderCanvas from "./components/ShaderCanvas.jsx";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const IMAGES = {
  drilling:
    "https://images.pexels.com/photos/31249535/pexels-photo-31249535.jpeg?auto=compress&cs=tinysrgb&w=2200",
  worksite:
    "https://images.pexels.com/photos/15109992/pexels-photo-15109992.jpeg?auto=compress&cs=tinysrgb&w=1400",
  northGeorgia:
    "https://images.unsplash.com/photo-1612461451120-3e9a2a08ee6f?auto=format&fit=crop&w=1400&q=85",
};

const SERVICES = [
  {
    number: "01",
    title: "Water well systems",
    copy: "6-inch drilled wells for residential and commercial properties.",
    Icon: Drill,
  },
  {
    number: "02",
    title: "Pumps & well service",
    copy: "Pump sales and service, hydro-fracturing, and well abandonment.",
    Icon: Gauge,
  },
  {
    number: "03",
    title: "Geothermal systems",
    copy: "Ground-loop drilling and installation for geothermal projects.",
    Icon: ThermometerSun,
  },
  {
    number: "04",
    title: "Site preparation",
    copy: "Trenching and excavation for well and property projects.",
    Icon: Wrench,
  },
];

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#approach" },
  { label: "Service area", href: "#service-area" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#estimate" },
];

const START_STEPS = [
  ["01", "Share the location", "Tell us the town or county."],
  ["02", "Choose a service", "New well, pump, geothermal, or site work."],
  ["03", "Discuss next steps", "We’ll talk through the project and service fit."],
];

function Brand({ light = false }) {
  return (
    <a
      className={"inline-flex shrink-0 items-center gap-3 " + (light ? "text-white" : "text-brand-charcoal")}
      href="#top"
      aria-label="Davidson Well Drilling home"
    >
      <span className="grid size-10 place-items-center rounded-xl bg-brand-charcoal text-brand-sky shadow-[inset_0_-3px_0_#0095d9]">
        <Droplets size={21} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="leading-none">
        <span className="block text-[12px] font-extrabold tracking-[.15em]">DAVIDSON</span>
        <span className={"mt-1.5 block text-[8px] font-bold tracking-[.24em] " + (light ? "text-white/70" : "text-brand-charcoal")}>
          WELL DRILLING, INC.
        </span>
      </span>
    </a>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-charcoal/10 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[72px] w-[min(1280px,calc(100%_-_36px))] items-center justify-between gap-3 sm:w-[min(1280px,calc(100%_-_56px))]">
        <Brand />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="text-xs font-semibold text-brand-charcoal/75 transition-colors hover:text-brand-charcoal hover:underline">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <a className="hidden items-center gap-2 text-xs font-bold text-brand-charcoal xl:inline-flex" href="tel:+17067546033">
            <Phone size={14} aria-hidden="true" /> (706) 754-6033
          </a>
          <a className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-md bg-brand-charcoal px-3 text-xs font-bold text-white shadow-sm transition hover:bg-brand-sky hover:text-brand-charcoal sm:min-h-11 sm:px-4 sm:text-sm" href="#estimate">
            <span className="sm:hidden">Get an estimate</span>
            <span className="hidden sm:inline">Request an Estimate</span>
            <ArrowUpRight className="hidden sm:block" size={14} aria-hidden="true" />
          </a>
          <button
            className="grid size-10 shrink-0 place-items-center rounded-md border border-brand-light-gray text-brand-charcoal lg:hidden"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" className="border-t border-brand-light-gray bg-white px-5 py-3 shadow-lg lg:hidden" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} onClick={closeMenu} className="flex min-h-11 items-center justify-between border-b border-brand-light-gray/80 text-sm font-semibold text-brand-charcoal">
              {link.label}<ArrowRight size={15} className="text-brand-cerulean" aria-hidden="true" />
            </a>
          ))}
          <a href="tel:+17067546033" className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-md border border-brand-light-gray text-sm font-bold text-brand-charcoal">
            <Phone size={15} aria-hidden="true" />(706) 754-6033
          </a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-section relative isolate overflow-hidden bg-brand-charcoal text-white">
      <img src={IMAGES.drilling} alt="" aria-hidden="true" fetchPriority="high" className="absolute inset-0 size-full object-cover object-center" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(51,51,51,.96)_0%,rgba(51,51,51,.84)_47%,rgba(51,51,51,.38)_100%)]" />
      <div className="absolute inset-0 opacity-[.08] mix-blend-screen"><ShaderCanvas /></div>
      <div className="relative mx-auto flex min-h-[min(720px,calc(100svh-72px))] w-[min(1280px,calc(100%_-_36px))] items-center py-14 sm:w-[min(1280px,calc(100%_-_56px))] sm:py-16 lg:py-20">
        <div className="relative z-10 max-w-[920px]">
          <p className="hero-kicker inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.16em] text-brand-sky sm:text-xs">
            <span className="h-px w-8 bg-brand-sky" />
            Well drilling · Pump systems · Geothermal
          </p>
          <h1 className="hero-title mt-5 max-w-[900px] font-heading text-[clamp(3rem,7.1vw,6.7rem)] font-bold leading-[.97] tracking-[-.055em] text-white">
            Well drilling <span className="text-brand-sky">for reliable water.</span>
          </h1>
          <p className="hero-copy mt-6 max-w-[660px] text-base leading-7 text-white/90 sm:text-lg sm:leading-8">
            6-inch drilled wells, pump service, and geothermal systems for homes and businesses across Northeast Georgia and Western South Carolina.
          </p>
          <div className="hero-actions mt-8 flex flex-wrap gap-3">
            <a href="#estimate" className="inline-flex min-h-12 items-center gap-3 rounded-md bg-brand-sky px-5 text-sm font-bold text-brand-charcoal shadow-lg shadow-brand-charcoal/20 transition hover:-translate-y-0.5 hover:bg-white">
              Request an Estimate <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="tel:+17067546033" className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/35 bg-white/5 px-5 text-sm font-bold text-white backdrop-blur-sm transition hover:border-white hover:bg-white/10">
              <Phone size={15} aria-hidden="true" /> Call (706) 754-6033
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceRibbon() {
  const labels = ["6-inch drilled wells", "Residential + commercial", "Pump + geothermal service", "Northeast GA + Western SC"];
  return (
    <section className="border-b border-brand-light-gray bg-white" aria-label="Service highlights">
      <div className="mx-auto grid w-[min(1280px,calc(100%_-_36px))] grid-cols-2 divide-x divide-y divide-brand-light-gray sm:w-[min(1280px,calc(100%_-_56px))] sm:grid-cols-4 sm:divide-y-0">
        {labels.map((label, index) => (
          <div key={label} className="flex min-h-[68px] items-center gap-3 px-3 py-4 sm:min-h-[76px] sm:px-5 lg:px-7">
            <span className="size-2 shrink-0 rounded-full bg-brand-cerulean" aria-hidden="true" />
            <span className="text-[10px] font-bold uppercase leading-4 tracking-[.07em] text-brand-charcoal sm:text-[11px]">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-brand-white py-16 sm:py-24">
      <div className="mx-auto w-[min(1280px,calc(100%_-_36px))] sm:w-[min(1280px,calc(100%_-_56px))]">
        <div className="reveal mb-10 grid gap-6 md:mb-14 md:grid-cols-[1.1fr_.7fr] md:items-end md:gap-12">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.18em] text-brand-charcoal sm:text-xs">
              <span className="h-px w-8 bg-brand-cerulean" aria-hidden="true" />
              Our services
            </p>
            <h2 className="mt-5 max-w-[650px] font-heading text-[clamp(2.75rem,5.4vw,4.75rem)] font-semibold leading-[1.03] tracking-[-.04em] text-brand-charcoal">
              <span className="block">Well drilling &amp;</span>
              <span className="block text-brand-cerulean">water systems</span>
            </h2>
          </div>
          <div className="max-w-[440px] pb-1 md:justify-self-end">
            <p className="text-base leading-7 text-brand-charcoal sm:text-lg sm:leading-8">Drilling, pump, geothermal, and site work for residential and commercial properties.</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ number, title, copy, Icon }) => (
            <a href="#estimate" key={number} className="service-card reveal group relative flex min-h-[238px] flex-col overflow-hidden border border-brand-light-gray bg-white p-5 text-brand-charcoal transition duration-300 hover:-translate-y-1 hover:border-brand-cerulean hover:shadow-[0_16px_36px_rgba(0,149,217,.12)] sm:p-6">
              <span className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full border border-brand-sky/30 transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
              <span className="pointer-events-none absolute -right-3 -top-3 size-16 rounded-full border border-brand-cerulean/20" aria-hidden="true" />
              <span className="relative flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-sky text-brand-charcoal transition-colors group-hover:bg-brand-cerulean group-hover:text-white">
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span aria-hidden="true" className="font-heading text-3xl font-extrabold tracking-[-.06em] text-brand-slate/30">{number}</span>
              </span>
              <span className="relative mt-6 block font-heading text-lg font-bold leading-tight tracking-[-.02em] sm:text-xl">{title}</span>
              <span className="relative mt-2 block text-sm leading-6 text-brand-charcoal">{copy}</span>
              <span className="relative mt-auto inline-flex items-center gap-2 pt-4 text-[13px] font-bold text-brand-charcoal">
                Ask about this service <ArrowRight size={14} className="text-brand-cerulean transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section id="approach" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <div className="mx-auto w-[min(1280px,calc(100%_-_36px))] sm:w-[min(1280px,calc(100%_-_56px))]">
        <div className="reveal mb-9 max-w-2xl sm:mb-12">
          <p className="text-[10px] font-bold uppercase tracking-[.18em] text-brand-charcoal sm:text-[11px]">Getting started</p>
          <h2 className="mt-3 font-heading text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.04] tracking-[-.04em] text-brand-charcoal">A simpler first step.</h2>
        </div>
        <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_.98fr] lg:gap-14">
          <figure className="reveal relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-light-gray">
            <img src={IMAGES.worksite} alt="Workers beside drilling equipment at a job site" loading="lazy" className="absolute inset-0 size-full object-cover" />
          </figure>
          <ol className="reveal divide-y divide-brand-light-gray border-y border-brand-light-gray">
            {START_STEPS.map(([number, title, copy]) => (
              <li key={number} className="grid grid-cols-[48px_1fr] gap-4 py-5 first:pt-5 last:pb-5 sm:grid-cols-[56px_1fr] sm:gap-5 sm:py-6">
                <span className="grid size-10 place-items-center rounded-full bg-brand-sky font-heading text-sm font-bold text-brand-charcoal sm:size-11">{number}</span>
                <div>
                  <h3 className="font-heading text-base font-bold tracking-tight text-brand-charcoal sm:text-lg">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-brand-charcoal">{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <a href="#estimate" className="reveal mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-charcoal transition hover:underline">
          Tell us about your project <ArrowRight size={16} className="text-brand-cerulean" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function ServiceArea() {
  return (
    <section id="service-area" className="scroll-mt-24 bg-brand-white py-16 text-brand-charcoal sm:py-24">
      <div className="mx-auto grid w-[min(1280px,calc(100%_-_36px))] items-center gap-8 sm:w-[min(1280px,calc(100%_-_56px))] lg:grid-cols-[.95fr_1.05fr] lg:gap-14">
        <div className="reveal">
          <p className="text-[10px] font-bold uppercase tracking-[.18em] text-brand-charcoal sm:text-[11px]">Where we work</p>
          <h2 className="mt-3 max-w-[620px] font-heading text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.04] tracking-[-.04em]">Northeast Georgia to Western South Carolina.</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-brand-charcoal sm:text-base">Call with your town or county to confirm service availability.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-full border border-brand-light-gray px-3 py-2 text-xs font-semibold">Northeast Georgia</span>
            <span className="rounded-full border border-brand-light-gray px-3 py-2 text-xs font-semibold">Western South Carolina</span>
          </div>
          <div className="mt-7 flex items-start gap-3 border-t border-brand-light-gray pt-5">
            <MapPin size={18} className="mt-0.5 shrink-0 text-brand-cerulean" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[.12em]">Turnerville office</p>
              <address className="mt-1 not-italic text-sm leading-6">3454 Old Historic 441, Turnerville, GA 30580</address>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="https://www.google.com/maps/search/?api=1&query=3454+Old+Historic+441%2C+Turnerville%2C+GA+30580" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-brand-sky px-4 text-xs font-bold text-brand-charcoal transition hover:bg-brand-cerulean hover:text-white">
              Get directions <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href="tel:+17067546033" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-brand-light-gray px-4 text-xs font-bold text-brand-charcoal transition hover:border-brand-charcoal">
              <Phone size={14} aria-hidden="true" /> Call Davidson
            </a>
          </div>
        </div>
        <figure className="reveal relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-light-gray">
          <img src={IMAGES.northGeorgia} alt="Rolling green hills in the North Georgia mountains" loading="lazy" className="absolute inset-0 size-full object-cover" />
          <figcaption className="absolute bottom-4 left-4 rounded-md bg-brand-white/95 px-3 py-2 text-xs font-semibold text-brand-charcoal sm:bottom-5 sm:left-5">North Georgia landscape</figcaption>
        </figure>
      </div>
    </section>
  );
}

function FAQs() {
  const items = [
    {
      question: "What areas does Davidson serve?",
      answer: "Northeast Georgia and Western South Carolina. Call with your town or property location to confirm service availability.",
    },
    {
      question: "Can Davidson help with a well that has low production?",
      answer: "Hydro-fracturing may be an option for some underperforming wells. Suitability depends on the specific well and site conditions.",
    },
    {
      question: "What does Davidson handle for geothermal projects?",
      answer: "Davidson offers vertical ground-loop drilling and downhole installation. Call to confirm how coordination works with your HVAC contractor.",
    },
    {
      question: "Does Davidson work on residential and commercial wells?",
      answer: "Yes. Davidson offers residential and commercial well systems.",
    },
    {
      question: "Can I ask about pump sales or service?",
      answer: "Yes. Contact Davidson to discuss pump sales or service.",
    },
    {
      question: "What should I include in an estimate request?",
      answer: "Include the town or county, the service you need, and any details about the property or existing well.",
    },
  ];
  return (
    <section id="faqs" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <div className="mx-auto grid w-[min(1280px,calc(100%_-_36px))] gap-8 sm:w-[min(1280px,calc(100%_-_56px))] md:grid-cols-[.72fr_1fr] md:gap-12">
        <div className="reveal">
          <p className="text-[10px] font-bold uppercase tracking-[.18em] text-brand-charcoal sm:text-[11px]">Useful answers</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold leading-tight tracking-[-.04em] text-brand-charcoal sm:text-4xl">Quick answers before you call.</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-brand-charcoal">Clear details about coverage, services, and getting started.</p>
        </div>
        <div className="reveal divide-y divide-brand-light-gray border-y border-brand-light-gray">
          {items.map((item, index) => (
            <details className="group py-4 sm:py-5" key={item.question} open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-heading text-sm font-semibold text-brand-charcoal marker:hidden sm:text-base">
                {item.question}<ChevronDown size={17} className="shrink-0 text-brand-cerulean transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="max-w-2xl pr-8 pt-3 text-sm leading-6 text-brand-charcoal">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function EstimateForm() {
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const body = [
      "Estimate request for Davidson Well Drilling",
      "",
      "Name: " + values.get("name"),
      "Phone: " + (values.get("phone") || "Not provided"),
      "Email: " + values.get("email"),
      "Property location: " + values.get("location"),
      "Service: " + values.get("service"),
      "",
      "Project details:",
      values.get("details") || "No additional details provided.",
    ].join("\n");
    const subject = encodeURIComponent("Website estimate request");
    window.location.href = "mailto:info@davidsonwelldrillinginc.com?subject=" + subject + "&body=" + encodeURIComponent(body);
    setMessage("Your email app should open with the request ready to send.");
  };

  return (
    <section id="estimate" className="scroll-mt-24 bg-brand-white py-16 sm:py-24">
      <div className="mx-auto grid w-[min(1280px,calc(100%_-_36px))] gap-8 sm:w-[min(1280px,calc(100%_-_56px))] lg:grid-cols-[.82fr_1fr] lg:gap-16">
        <div className="reveal flex flex-col justify-center">
          <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-brand-charcoal sm:text-[11px]">Let’s talk about your project</p>
          <h2 className="mt-3 max-w-xl font-heading text-3xl font-semibold leading-[1.04] tracking-[-.04em] text-brand-charcoal sm:text-5xl">Tell us what you need.</h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-brand-charcoal sm:text-base">
            Share a few details about the property and the service you’re considering. Davidson serves Northeast Georgia and Western South Carolina.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="tel:+17067546033" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-brand-charcoal px-4 text-sm font-extrabold text-white transition hover:bg-brand-sky hover:text-brand-charcoal"><Phone size={15} aria-hidden="true" />Call (706) 754-6033</a>
            <a href="mailto:info@davidsonwelldrillinginc.com" className="inline-flex min-h-12 items-center gap-2 rounded-md border border-brand-charcoal/20 bg-white px-4 text-sm font-bold text-brand-charcoal transition hover:border-brand-cerulean"><ArrowUpRight size={15} aria-hidden="true" />Email Davidson</a>
          </div>
          <div className="mt-8 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 border-l-2 border-brand-cerulean pl-4 text-sm leading-6 text-brand-charcoal">
            <span className="font-bold text-brand-charcoal">Address</span><span>3454 Old Historic 441, Turnerville, GA 30580</span>
            <span className="font-bold text-brand-charcoal">Mail</span><span>PO Box 28, Turnerville, GA 30580</span>
            <span className="font-bold text-brand-charcoal">Toll-free</span><a href="tel:+18002041483" className="font-semibold text-brand-charcoal hover:underline">(800) 204-1483</a>
          </div>
          <p className="mt-4 text-xs leading-5 text-brand-charcoal">Concept form: continues in your email app; it does not submit to a server.</p>
        </div>

        <form className="reveal grid gap-4 border border-brand-light-gray bg-white p-5 shadow-[0_24px_70px_rgba(51,51,51,.08)] sm:grid-cols-2 sm:p-8" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-xs font-bold text-brand-charcoal">Your name<input className="min-h-12 rounded-md border border-brand-light-gray px-3 text-sm font-normal outline-none transition placeholder:text-brand-charcoal/70 focus:border-brand-cerulean focus:ring-2 focus:ring-brand-cerulean/15" name="name" autoComplete="name" placeholder="Name" required /></label>
          <label className="grid gap-2 text-xs font-bold text-brand-charcoal">Email address<input className="min-h-12 rounded-md border border-brand-light-gray px-3 text-sm font-normal outline-none transition placeholder:text-brand-charcoal/70 focus:border-brand-cerulean focus:ring-2 focus:ring-brand-cerulean/15" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
          <label className="grid gap-2 text-xs font-bold text-brand-charcoal">Phone <span className="font-normal text-brand-charcoal">(optional)</span><input className="min-h-12 rounded-md border border-brand-light-gray px-3 text-sm font-normal outline-none transition placeholder:text-brand-charcoal/70 focus:border-brand-cerulean focus:ring-2 focus:ring-brand-cerulean/15" name="phone" type="tel" autoComplete="tel" placeholder="(000) 000-0000" /></label>
          <label className="grid gap-2 text-xs font-bold text-brand-charcoal">Property town or county<input className="min-h-12 rounded-md border border-brand-light-gray px-3 text-sm font-normal outline-none transition placeholder:text-brand-charcoal/70 focus:border-brand-cerulean focus:ring-2 focus:ring-brand-cerulean/15" name="location" autoComplete="address-level2" placeholder="Town or county" required /></label>
          <label className="grid gap-2 text-xs font-bold text-brand-charcoal sm:col-span-2">Service you’re interested in
            <select className="min-h-12 rounded-md border border-brand-light-gray bg-white px-3 text-sm font-normal outline-none transition focus:border-brand-cerulean focus:ring-2 focus:ring-brand-cerulean/15" name="service" defaultValue="" required>
              <option value="" disabled>Choose a service</option>
              <option>6-inch water well drilling</option>
              <option>Residential or commercial well system</option>
              <option>Pump sales or service</option>
              <option>Hydro-fracturing</option>
              <option>Geothermal ground-loop work</option>
              <option>Trenching or excavating</option>
              <option>Well abandonment</option>
              <option>I’m not sure yet</option>
            </select>
          </label>
          <label className="grid gap-2 text-xs font-bold text-brand-charcoal sm:col-span-2">Anything else we should know? <span className="font-normal text-brand-charcoal">(optional)</span><textarea className="min-h-28 resize-y rounded-md border border-brand-light-gray px-3 py-3 text-sm font-normal outline-none transition placeholder:text-brand-charcoal/70 focus:border-brand-cerulean focus:ring-2 focus:ring-brand-cerulean/15" name="details" placeholder="Tell us a little about the project or existing system." /></label>
          <div className="sm:col-span-2">
            <button className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-brand-charcoal px-5 text-sm font-extrabold text-white transition hover:bg-brand-sky hover:text-brand-charcoal sm:w-auto" type="submit">Prepare email request <ArrowUpRight size={15} aria-hidden="true" /></button>
            {message && <p className="mt-3 text-xs text-brand-charcoal" role="status">{message}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-brand-charcoal py-9 text-white">
      <div className="mx-auto flex w-[min(1280px,calc(100%_-_36px))] flex-col gap-7 sm:w-[min(1280px,calc(100%_-_56px))] md:flex-row md:items-center md:justify-between">
        <Brand light />
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/70">
          <a href="tel:+17067546033" className="transition hover:text-brand-sky">(706) 754-6033</a>
          <a href="tel:+18002041483" className="transition hover:text-brand-sky">Toll-free (800) 204-1483</a>
          <a href="mailto:info@davidsonwelldrillinginc.com" className="transition hover:text-brand-sky">Email Davidson</a>
          <span>Turnerville, Georgia</span>
        </div>
        <p className="border-t border-white/15 pt-4 text-[11px] text-white/55 md:border-0 md:pt-0">Northeast Georgia · Western South Carolina</p>
      </div>
      <p className="mx-auto mt-6 w-[min(1280px,calc(100%_-_36px))] border-t border-white/10 pt-4 text-[10px] leading-5 text-white/45 sm:w-[min(1280px,calc(100%_-_56px))]">
        Concept photography is illustrative and does not depict Davidson projects.
      </p>
    </footer>
  );
}

export default function App() {
  const pageRef = useRef(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from(".hero-kicker, .hero-title, .hero-copy, .hero-actions", {
      autoAlpha: 0,
      y: 22,
      duration: 0.75,
      stagger: 0.09,
      ease: "power2.out",
      delay: 0.12,
    });
    gsap.utils.toArray(".reveal", pageRef.current).forEach((element) => {
      gsap.from(element, {
        autoAlpha: 0,
        y: 24,
        duration: 0.72,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true },
      });
    });
  }, { scope: pageRef });

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-hidden bg-white font-sans text-brand-charcoal">
      <SiteHeader />
      <main>
        <Hero />
        <ServiceRibbon />
        <Services />
        <Approach />
        <ServiceArea />
        <FAQs />
        <EstimateForm />
      </main>
      <SiteFooter />
    </div>
  );
}
