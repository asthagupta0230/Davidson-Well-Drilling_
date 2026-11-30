import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { workGalleryItems } from "../../data/services.js";
import ProjectImage from "./ProjectImage.jsx";
import Button from "../common/Button.jsx";
import { useGsapContext } from "../../animations/pageAnimations.js";

const categories = [
  "All",
  "Water Well Drilling",
  "Hydrofracturing",
  "Geothermal Installation",
  "Pump Services",
];

export default function ProjectGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxItem, setLightboxItem] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const galleryRef = useRef(null);
  const trackRef = useRef(null);
  const closeTimerRef = useRef(null);

  const filteredItems =
    selectedCategory === "All"
      ? workGalleryItems
      : workGalleryItems.filter((item) => item.category === selectedCategory);
  const itemCount = filteredItems.length;

  const scrollGallery = useCallback((direction) => {
    const track = trackRef.current;
    if (!track || itemCount < 2) return;

    const firstCard = track.querySelector(".work-gallery-card");
    const distance = firstCard
      ? firstCard.getBoundingClientRect().width + 16
      : track.clientWidth * 0.8;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    let nextPosition = track.scrollLeft + direction * distance;

    if (direction > 0 && nextPosition >= maxScroll - 8) nextPosition = 0;
    if (direction < 0 && nextPosition <= 0) nextPosition = maxScroll;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    track.scrollTo({
      left: nextPosition,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [itemCount]);

  useEffect(() => {
    if (isPaused || itemCount < 2) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const timer = window.setInterval(() => scrollGallery(1), 5200);
    return () => window.clearInterval(timer);
  }, [isPaused, itemCount, scrollGallery]);

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0, behavior: "auto" });
  }, [selectedCategory]);

  useEffect(() => {
    return () => window.clearTimeout(closeTimerRef.current);
  }, []);

  useEffect(() => {
    if (!lightboxItem) return undefined;

    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxItem]);

  useGsapContext(
    galleryRef,
    ({ gsap, prefersReducedMotion, scope }) => {
      if (prefersReducedMotion) return;

      gsap.fromTo(
        scope.querySelectorAll(".work-gallery-card"),
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
        },
      );
    },
    [selectedCategory],
  );

  function closeLightbox() {
    if (!lightboxItem) return;
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setLightboxItem(null);
      setIsClosing(false);
    }, 180);
  }

  function openLightbox(item) {
    window.clearTimeout(closeTimerRef.current);
    setIsClosing(false);
    setLightboxItem(item);
  }

  return (
    <section ref={galleryRef} className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <header className="flex flex-col gap-5 border-b border-[#102A40]/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[10px] font-extrabold tracking-[0.18em] text-[#008FCB] uppercase">
              Field capabilities
            </span>
            <h2 className="mt-2 font-heading text-[clamp(28px,4vw,48px)] font-extrabold leading-none tracking-[-0.055em] text-[#102A40]">
              Work from the ground up.
            </h2>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scrollGallery(-1)}
              aria-label="Show previous projects"
              className="grid size-10 place-items-center rounded-full border border-[#102A40]/15 bg-white text-[#102A40] transition hover:border-[#008FCB] hover:text-[#008FCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
            >
              <ArrowLeft size={17} />
            </button>
            <button
              type="button"
              onClick={() => scrollGallery(1)}
              aria-label="Show next projects"
              className="grid size-10 place-items-center rounded-full bg-[#03AFF7] text-[#102A40] transition hover:bg-[#008FCB] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008FCB]"
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </header>

        <div
          role="group"
          aria-label="Filter work by service category"
          className="mt-5 flex gap-2 overflow-x-auto pb-2 scrollbar-hidden"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-10 shrink-0 rounded-full px-4 text-[11px] font-extrabold transition-colors sm:text-xs ${
                  active
                    ? "bg-[#102A40] text-white"
                    : "bg-[#F2F8FC] text-[#102A40] hover:bg-[#008FCB] hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div
          ref={trackRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Davidson Well Drilling project gallery"
          className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-5 scrollbar-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
          }}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {filteredItems.map((item) => (
            <ProjectImage key={item.id} item={item} onExpand={openLightbox} />
          ))}
        </div>

        <div className="mt-3 flex flex-col items-start justify-between gap-4 rounded-[14px] bg-[#F2F8FC] p-5 sm:flex-row sm:items-center sm:p-7">
          <div>
            <span className="text-[9px] font-extrabold tracking-[0.16em] text-[#008FCB] uppercase">
              Planning your site
            </span>
            <h2 className="mt-1 font-heading text-xl font-extrabold tracking-[-0.04em] text-[#102A40] sm:text-2xl">
              Have a project in mind?
            </h2>
          </div>
          <Button to="/request-estimate">Request an Estimate</Button>
        </div>
      </div>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={closeLightbox}
          className={`work-lightbox-backdrop fixed inset-0 z-[60] flex items-center justify-center bg-[#102A40]/90 p-3 backdrop-blur-sm sm:p-6 ${isClosing ? "is-closing" : ""}`}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className={`work-lightbox-dialog relative max-h-[92dvh] w-full max-w-[900px] overflow-y-auto rounded-[14px] bg-white text-[#102A40] shadow-2xl sm:rounded-[18px] ${isClosing ? "is-closing" : ""}`}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 grid size-10 place-items-center rounded-full bg-[#102A40] text-white transition-colors hover:bg-[#008FCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] sm:top-4 sm:right-4"
            >
              <X size={18} />
            </button>

            <img
              src={lightboxItem.image}
              alt={lightboxItem.alt}
              className="max-h-[65dvh] w-full object-cover object-center"
            />

            <div className="p-5 sm:p-7">
              <span className="text-[9px] font-extrabold tracking-[0.16em] text-[#008FCB] uppercase sm:text-[10px]">
                {lightboxItem.category} · {lightboxItem.region}
              </span>
              <h3 className="mt-2 font-heading text-xl font-extrabold tracking-[-0.04em] sm:text-2xl">
                {lightboxItem.title}
              </h3>
              <p className="mt-2 max-w-[700px] text-sm leading-[1.7] text-[#142B3D]/75">
                {lightboxItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
