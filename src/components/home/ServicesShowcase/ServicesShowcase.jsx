import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { homeMedia } from "../../../data/homeMedia.js";
import { useGsapContext } from "../../../animations/pageAnimations.js";

const serviceHighlights = [
  {
    number: "01",
    eyebrow: "Fresh Water Supply",
    title: "Water Well Drilling",
    description:
      "Fresh water well drilling, casing, and pump integration planned for local bedrock and groundwater conditions.",
    to: "/services#water-well-drilling",
    image: homeMedia.serviceWellDrilling.src,
    alt: homeMedia.serviceWellDrilling.alt,
  },
  {
    number: "02",
    eyebrow: "Yield Enhancement",
    title: "Hydrofracturing",
    description:
      "Controlled downhole water pressure designed to clear and widen natural rock fractures in low-producing wells.",
    to: "/services#hydrofracturing",
    image: homeMedia.serviceHydrofracturing.src,
    alt: homeMedia.serviceHydrofracturing.alt,
  },
  {
    number: "03",
    eyebrow: "Thermal Exchange",
    title: "Geothermal Solutions",
    description:
      "Vertical ground loop drilling and closed-loop downhole installation engineered for steady earth heat transfer.",
    to: "/services#geothermal-ground-loop-system",
    image: homeMedia.serviceGeothermal.src,
    alt: homeMedia.serviceGeothermal.alt,
  },
];

export default function ServicesShowcase() {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(".home-service-card", {
      opacity: 0,
      y: 20,
      duration: 0.65,
      stagger: 0.1,
      ease: "power3.out",
      immediateRender: false,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: scope,
        start: "top 85%",
        once: true,
      },
    });
  });

  return (
    <section
      ref={sectionRef}
      className="border-y border-[#102A40]/10 bg-[#F2F8FC] py-20 text-[#102A40] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[640px]">
            <span className="text-xs font-bold tracking-[0.14em] text-[#008FCB] uppercase">
              Core Services
            </span>
            <h2 className="mt-3 font-heading text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#102A40] [text-wrap:balance]">
              Focused Drilling &amp; Subsurface Solutions.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#142B3D]/80 sm:text-base">
              Three primary disciplines, supported by complete water pump
              installation, downhole placement, and ongoing pump service.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 border-[#03AFF7] pb-1.5 text-sm font-bold text-[#008FCB] transition-colors hover:border-[#008FCB] hover:text-[#102A40] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7]"
          >
            <span>View All Services</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {serviceHighlights.map((item) => (
            <Link
              key={item.number}
              to={item.to}
              className="home-service-card group flex flex-col overflow-hidden rounded-[12px] border border-[#102A40]/10 bg-white transition-colors duration-200 hover:border-[#03AFF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
            >
              <div className="overflow-hidden bg-[#142B3D]">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="tracking-[0.1em] text-[#008FCB] uppercase">
                      {item.eyebrow}
                    </span>
                    <span className="font-mono tabular-nums text-[#102A40]/45">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-xl font-extrabold text-[#102A40] transition-colors group-hover:text-[#008FCB]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.7] text-[#142B3D]/80">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#102A40]/10 pt-4 text-xs font-extrabold text-[#008FCB]">
                  <span>Explore {item.title}</span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
