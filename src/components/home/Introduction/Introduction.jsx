import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { companyInfo } from "../../../data/navigation.js";
import { homeMedia } from "../../../data/homeMedia.js";
import { useGsapContext } from "../../../animations/pageAnimations.js";

export default function Introduction() {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(".home-intro-reveal", {
      opacity: 0,
      y: 18,
      duration: 0.65,
      stagger: 0.1,
      ease: "power3.out",
      immediateRender: false,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: scope,
        start: "top 86%",
        once: true,
      },
    });
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-white py-20 text-[#102A40] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-center lg:col-span-6">
            <span className="home-intro-reveal text-xs font-bold tracking-[0.14em] text-[#008FCB] uppercase">
              About Davidson Well Drilling
            </span>

            <h2 className="home-intro-reveal mt-3 font-heading text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#102A40] [text-wrap:balance]">
              Five Decades of Practical Subsurface Experience.
            </h2>

            <p className="home-intro-reveal mt-5 max-w-[540px] text-[15px] leading-[1.75] text-[#142B3D]/80 sm:text-base">
              Founded in {companyInfo.established}, Davidson Well Drilling, Inc.
              delivers fresh water well drilling, submersible pump installation
              and service, bedrock hydrofracturing, and vertical geothermal
              ground loops across {companyInfo.serviceRegionSummary}.
            </p>

            <div className="home-intro-reveal mt-8 grid grid-cols-2 gap-6 border-t border-[#102A40]/10 pt-6 sm:max-w-[460px]">
              <div>
                <p className="font-heading text-2xl font-extrabold tabular-nums text-[#008FCB]">
                  1973
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#142B3D]/75">
                  Year established in the region
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl font-extrabold text-[#102A40]">
                  2 States
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#142B3D]/75">
                  Northeast Georgia &amp; Upstate South Carolina
                </p>
              </div>
            </div>

            <div className="home-intro-reveal mt-8">
              <Link
                to="/about-us"
                className="inline-flex items-center gap-2 border-b-2 border-[#03AFF7] pb-1.5 text-sm font-bold text-[#008FCB] transition-colors hover:border-[#008FCB] hover:text-[#102A40] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7]"
              >
                <span>Learn More About Us</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="home-intro-reveal lg:col-span-6">
            <div className="h-full overflow-hidden rounded-[12px] border border-[#102A40]/10 bg-[#F2F8FC]">
              <img
                src={homeMedia.introField.src}
                alt={homeMedia.introField.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] h-full w-full object-cover object-center lg:aspect-auto lg:min-h-[420px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
