import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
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

function tileLayout(index, total) {
  if (total === 1) return "col-span-2 aspect-[16/10] md:col-span-6 md:row-span-2 md:aspect-auto";
  if (total === 4) {
    return [
      "col-span-2 aspect-[16/10] md:col-span-6 md:row-span-2 md:aspect-auto",
      "col-span-1 aspect-[3/4] sm:aspect-[4/5] md:col-span-3 md:row-span-1 md:aspect-auto",
      "col-span-1 aspect-[3/4] sm:aspect-[4/5] md:col-span-3 md:row-span-1 md:aspect-auto",
      "col-span-2 aspect-[16/10] sm:aspect-[16/9] md:col-span-6 md:row-span-1 md:aspect-auto",
    ][index];
  }
  return "col-span-2 aspect-[16/10] md:col-span-4 md:row-span-2 md:aspect-auto";
}

export default function ProjectGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxItem, setLightboxItem] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const galleryRef = useRef(null);
  const closeTimerRef = useRef(null);

  const filteredItems =
    selectedCategory === "All"
      ? workGalleryItems
      : workGalleryItems.filter((item) => item.category === selectedCategory);
  const itemCount = filteredItems.length;

  useGsapContext(
    galleryRef,
    ({ gsap, prefersReducedMotion, scope }) => {
      if (prefersReducedMotion) return;

      gsap.fromTo(
        scope.querySelectorAll(".work-gallery-card, .work-detail-panel"),
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    },
    [selectedCategory]
  );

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

  const singleItem = itemCount === 1 ? filteredItems[0] : null;

  return (
    <section ref={galleryRef} className="bg-white py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#102A40]/10 pb-5">
          <div>
            <span className="inline-flex items-center gap-3 text-[9px] font-extrabold tracking-[0.2em] text-[#008FCB] uppercase sm:text-[10px]">
              <span className="h-px w-6 bg-[#03AFF7]" />
              Field capabilities
            </span>
            <h2 className="mt-2.5 font-heading text-[clamp(26px,3.6vw,44px)] leading-none font-extrabold tracking-[-0.055em] text-[#102A40]">
              Work from the ground up.
            </h2>
          </div>
          <span className="font-mono text-[9px] font-bold tracking-[0.14em] text-[#142B3D]/45 uppercase tabular-nums">
            {String(itemCount).padStart(2, "0")} records ·{" "}
            {selectedCategory === "All" ? "All fields" : selectedCategory}
          </span>
        </header>

        <div
          role="group"
          aria-label="Filter work by service category"
          className="mt-4 flex gap-1.5 overflow-x-auto pb-2 scrollbar-hidden"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-9 shrink-0 rounded-full px-3.5 text-[10px] font-extrabold tracking-[0.02em] transition-colors sm:text-[11px] ${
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

        {/* Mosaic of small tiles with varied shapes */}
        <div className="mt-4 grid grid-cols-2 items-stretch gap-2.5 sm:gap-3 md:auto-rows-[190px] md:grid-cols-12 lg:auto-rows-[200px]">
          {filteredItems.map((item, index) => (
            <ProjectImage
              key={item.id}
              item={item}
              index={index}
              onExpand={openLightbox}
              className={tileLayout(index, itemCount)}
            />
          ))}

          {singleItem && (
            <div className="work-detail-panel col-span-2 flex flex-col justify-between rounded-[6px] border border-[#102A40]/10 bg-[#F2F8FC] p-5 md:col-span-6 md:row-span-2">
              <div>
                <span className="text-[9px] font-extrabold tracking-[0.18em] text-[#008FCB] uppercase">
                  {singleItem.category}
                </span>
                <h3 className="mt-2 max-w-[340px] font-heading text-xl leading-[1.1] font-extrabold tracking-[-0.035em] text-[#102A40] sm:text-2xl">
                  {singleItem.title}
                </h3>
                <p className="mt-2 max-w-[360px] text-xs leading-[1.75] text-[#142B3D]/75 sm:text-sm">
                  {singleItem.description}
                </p>
              </div>

              <dl className="mt-5 grid gap-2 border-t border-[#102A40]/12 pt-4 text-[9px] font-extrabold tracking-[0.14em] uppercase">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#142B3D]/45">Region</dt>
                  <dd className="text-right text-[#102A40]">
                    {singleItem.region}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#142B3D]/45">Discipline</dt>
                  <dd className="text-right text-[#102A40]">
                    {singleItem.category}
                  </dd>
                </div>
              </dl>

              <div className="mt-4">
                <Button to="/request-estimate">Request an Estimate</Button>
              </div>
            </div>
          )}
        </div>

        {/* Slim closing strip */}
        <div className="mt-7 flex flex-col gap-4 border-t border-[#102A40]/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-[9px] font-extrabold tracking-[0.18em] text-[#008FCB] uppercase">
              Planning your site
            </span>
            <p className="mt-1 font-heading text-lg font-extrabold tracking-[-0.035em] text-[#102A40] sm:text-xl">
              Have a project in mind?
            </p>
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
          className={`work-lightbox-backdrop fixed inset-0 z-[60] flex items-center justify-center bg-[#102A40]/90 p-3 backdrop-blur-sm sm:p-6 ${
            isClosing ? "is-closing" : ""
          }`}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className={`work-lightbox-dialog relative max-h-[92dvh] w-full max-w-[860px] overflow-y-auto rounded-[10px] bg-white text-[#102A40] shadow-2xl ${
              isClosing ? "is-closing" : ""
            }`}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-[#102A40] text-white transition-colors hover:bg-[#008FCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] sm:top-4 sm:right-4"
            >
              <X size={17} />
            </button>

            <img
              src={lightboxItem.image}
              alt={lightboxItem.alt}
              className="max-h-[62dvh] w-full object-cover object-center"
            />

            <div className="p-4 sm:p-6">
              <span className="text-[9px] font-extrabold tracking-[0.16em] text-[#008FCB] uppercase">
                {lightboxItem.category} · {lightboxItem.region}
              </span>
              <h3 className="mt-1.5 font-heading text-lg font-extrabold tracking-[-0.04em] sm:text-xl">
                {lightboxItem.title}
              </h3>
              <p className="mt-1.5 max-w-[620px] text-xs leading-[1.7] text-[#142B3D]/75 sm:text-sm">
                {lightboxItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
