import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import Navbar from "../../common/Navbar.jsx";
import { companyInfo } from "../../../data/navigation.js";
import { homeMedia } from "../../../data/homeMedia.js";

const heroPhotos = [
  {
    src: homeMedia.heroRig.src,
    alt: homeMedia.heroRig.alt,
    label: "WELL DRILLING",
    className: "hero-photo-main left-[6%] top-[8%] z-[1] h-[74%] w-[76%]",
  },
  {
    src: homeMedia.introField.src,
    alt: homeMedia.introField.alt,
    label: "WELLHEAD & PUMP",
    className: "hero-photo-pump top-[20%] right-0 z-[2] h-[47%] w-[40%]",
  },
  {
    src: homeMedia.serviceGeothermal.src,
    alt: homeMedia.serviceGeothermal.alt,
    label: "GEOTHERMAL LOOPS",
    className: "hero-photo-geothermal bottom-[5%] left-[15%] z-[3] h-[39%] w-[48%]",
  },
];

function HeroPhoto({ photo, index }) {
  return (
    <figure
      className={`hero-photo ${photo.className} absolute overflow-hidden rounded-[14px] border-[5px] border-white bg-[#102A40] shadow-[0_20px_50px_rgba(16,42,64,.18)] sm:rounded-[18px] sm:border-[7px]`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading={index === 0 ? "eager" : "lazy"}
        fetchPriority={index === 0 ? "high" : "auto"}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.035]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102A40]/70 via-transparent to-transparent" />
      <figcaption className="absolute right-3 bottom-3 left-3 flex items-center gap-2 text-[8px] font-extrabold tracking-[0.15em] text-white uppercase sm:right-4 sm:bottom-4 sm:left-4 sm:text-[9px]">
        <span className="size-1.5 rounded-full bg-[#03AFF7]" />
        {photo.label}
      </figcaption>
    </figure>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return undefined;

    const context = gsap.context(() => {
      gsap.fromTo(
        ".hero-reveal",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.09, ease: "power3.out" },
      );
      gsap.fromTo(
        ".hero-photo",
        { opacity: 0, y: 22, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.12,
          delay: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );
      gsap.fromTo(
        ".hero-year-stamp",
        { opacity: 0, scale: 0.88, rotate: -7 },
        { opacity: 1, scale: 1, rotate: 0, duration: 0.6, delay: 0.45, ease: "back.out(1.5)" },
      );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#F2F8FC] text-[#102A40]"
    >
      <div className="bg-[#102A40]">
        <Navbar variant="hero" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_73%_44%,rgba(3,175,247,.15),transparent_38%)]"
      />

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-8 px-4 py-9 sm:gap-10 sm:px-8 sm:py-12 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-10">
        <div className="relative z-10 lg:col-span-6">
          <p className="hero-reveal inline-flex flex-wrap items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#142B3D] sm:text-[11px] sm:tracking-[0.18em]">
            <span aria-hidden="true" className="h-px w-7 bg-[#03AFF7]" />
            Davidson Well Drilling · Established {companyInfo.established}
          </p>

          <h1 className="hero-reveal mt-5 max-w-[640px] font-heading text-[clamp(3.15rem,8.5vw,6.4rem)] font-extrabold leading-[0.89] tracking-[-0.075em] text-[#102A40] [text-wrap:balance] sm:mt-6">
            Water, well <span className="text-[#008FCB]">&amp;</span>
            <span className="mt-1 block font-display font-semibold italic tracking-[-0.055em] text-[#008FCB]">
              geothermal.
            </span>
          </h1>

          <p className="hero-reveal mt-5 max-w-[470px] text-sm leading-[1.7] text-[#142B3D]/80 sm:mt-6 sm:text-base">
            Drilling, pump service, hydrofracturing, and ground loops across {companyInfo.serviceRegionSummary}.
          </p>

          <div className="hero-reveal mt-6 flex flex-col gap-2.5 min-[420px]:flex-row min-[420px]:flex-wrap sm:mt-7">
            <Link
              to="/request-estimate"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-[6px] bg-[#03AFF7] px-6 py-3 text-sm font-extrabold text-[#102A40] transition-colors hover:bg-[#008FCB] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008FCB] min-[420px]:w-auto"
            >
              Request an Estimate <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-[6px] border border-[#102A40]/20 bg-white/70 px-6 py-3 text-sm font-bold text-[#102A40] transition-colors hover:border-[#008FCB] hover:text-[#008FCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008FCB] min-[420px]:w-auto"
            >
              Explore Services
            </Link>
          </div>

          <div className="hero-reveal mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#102A40]/12 pt-4 text-[10px] font-extrabold tracking-[0.12em] text-[#142B3D]/75 uppercase sm:mt-8 sm:pt-5 sm:text-[11px]">
            <span>Water wells</span>
            <span className="size-1 rounded-full bg-[#03AFF7]" />
            <span>Pumps</span>
            <span className="size-1 rounded-full bg-[#03AFF7]" />
            <span>Geothermal</span>
          </div>
        </div>

        <div className="hero-stage relative mx-auto aspect-[1.05] w-full max-w-[580px] lg:col-span-6 lg:aspect-[1.04] lg:max-w-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[8%] right-[2%] size-[58%] rounded-full border border-[#03AFF7]/20 shadow-[0_0_0_24px_rgba(3,175,247,.035),0_0_0_54px_rgba(3,175,247,.025)]"
          />
          {heroPhotos.map((photo, index) => (
            <HeroPhoto key={photo.label} photo={photo} index={index} />
          ))}
          <div className="hero-year-stamp absolute top-[2%] right-[3%] z-10 grid size-[76px] place-items-center rounded-full border border-[#008FCB]/30 bg-white text-center text-[#102A40] shadow-[0_12px_30px_rgba(16,42,64,.12)] sm:size-[88px]">
            <span className="block text-[8px] font-extrabold tracking-[0.14em] text-[#008FCB] uppercase">
              Since
              <strong className="mt-0.5 block font-heading text-lg tracking-[-0.06em] text-[#102A40] sm:text-xl">
                1973
              </strong>
            </span>
          </div>
          <div className="absolute bottom-[1%] left-[1%] z-10 hidden rounded-full border border-white/70 bg-[#102A40] px-4 py-2.5 text-[9px] font-extrabold tracking-[0.14em] text-white uppercase shadow-lg min-[420px]:block">
            Field work across two states
          </div>
        </div>
      </div>

      <div className="border-t border-[#102A40]/10 bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 text-[10px] font-semibold text-[#142B3D]/80 sm:px-8 sm:py-4 sm:text-xs lg:px-12">
          <span>Serving {companyInfo.serviceRegionSummary}</span>
          <span className="font-extrabold tracking-[0.08em] text-[#008FCB] uppercase">
            Local knowledge · Clear work · Since 1973
          </span>
        </div>
      </div>
    </section>
  );
}
