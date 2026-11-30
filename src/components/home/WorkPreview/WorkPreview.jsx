import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { homeMedia } from "../../../data/homeMedia.js";

const ARCHIVE = [
  {
    code: "W-01",
    category: "Water well drilling",
    title: "Wellhead & downhole pump assembly",
    image: homeMedia.workPrimary.src,
    alt: homeMedia.workPrimary.alt,
  },
  {
    code: "W-02",
    category: "Hydrofracturing",
    title: "Bedrock fracture stimulation",
    image: homeMedia.workSecondaryOne.src,
    alt: homeMedia.workSecondaryOne.alt,
  },
  {
    code: "W-03",
    category: "Geothermal solutions",
    title: "Vertical ground loop drilling",
    image: homeMedia.workSecondaryTwo.src,
    alt: homeMedia.workSecondaryTwo.alt,
  },
];

const LEAD = ARCHIVE[0];
const REMAINING = ARCHIVE.slice(1);

export default function WorkPreview() {
  return (
    <section className="relative overflow-hidden bg-white py-14 text-[#102A40] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <header className="grid gap-6 border-b border-[#102A40]/12 pb-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-3 text-[9px] font-extrabold tracking-[0.24em] text-[#008FCB] uppercase sm:text-[10px]">
              <span className="h-px w-7 bg-[#03AFF7]" />
              04 — Field archive
            </span>
            <h2 className="mt-4 font-heading text-[clamp(2rem,4.2vw,3.6rem)] leading-[0.95] font-extrabold tracking-[-0.055em] text-[#102A40]">
              Work from the{" "}
              <span className="font-display font-semibold tracking-[-0.045em] text-[#008FCB] italic">
                ground up.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-[330px] text-sm leading-[1.75] text-[#142B3D]/70">
              A record of the work behind the service — wells, fracture work and
              ground loops, photographed on site.
            </p>
            <Link
              to="/our-work"
              className="group mt-4 inline-flex items-center gap-2 border-b border-[#03AFF7] pb-1 text-[10px] font-extrabold tracking-[0.18em] text-[#008FCB] uppercase transition-colors hover:border-[#102A40] hover:text-[#102A40] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03AFF7]"
            >
              Explore all work
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </header>

        <div className="mt-6 grid grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-4">
          {/* Lead project */}
          <Link
            to="/our-work"
            className="group flex flex-col overflow-hidden rounded-[4px] border border-[#102A40]/10 bg-[#102A40] transition-shadow duration-300 hover:shadow-[0_30px_60px_-32px_rgba(16,42,64,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7] lg:col-span-7"
          >
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[320px] lg:flex-1">
              <img
                src={LEAD.image}
                alt={LEAD.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <span className="absolute top-4 left-4 inline-flex items-center gap-2 border border-white/25 bg-[#0A2233]/70 px-2.5 py-1 font-mono text-[8px] font-bold tracking-[0.16em] text-[#8CE0FF] backdrop-blur-sm">
                {LEAD.code}
                <span aria-hidden="true" className="h-2.5 w-px bg-white/25" />
                <span className="text-white/70">Featured</span>
              </span>
            </div>

            <div className="flex items-center justify-between gap-4 bg-[#102A40] p-4 sm:p-6">
              <div>
                <span className="block text-[8px] font-extrabold tracking-[0.2em] text-[#8CE0FF] uppercase">
                  {LEAD.category}
                </span>
                <p className="mt-1.5 max-w-[380px] font-heading text-lg leading-tight font-extrabold tracking-[-0.03em] text-white sm:text-2xl">
                  {LEAD.title}
                </p>
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/25 text-white transition-colors duration-300 group-hover:border-[#03AFF7] group-hover:bg-[#03AFF7] group-hover:text-[#102A40]">
                <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Supporting projects */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-4">
            {REMAINING.map((item) => (
              <Link
                key={item.code}
                to="/our-work"
                className="group flex flex-col overflow-hidden rounded-[4px] border border-[#102A40]/10 bg-white transition-[border-color,box-shadow] duration-300 hover:border-[#03AFF7]/45 hover:shadow-[0_22px_44px_-30px_rgba(16,42,64,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
              >
                <div className="relative aspect-[16/9] overflow-hidden lg:aspect-auto lg:min-h-[178px] lg:flex-1">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                  <span className="absolute top-3 left-3 border border-white/30 bg-white/90 px-2 py-0.5 font-mono text-[8px] font-bold tracking-[0.14em] text-[#102A40]">
                    {item.code}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 p-4">
                  <div>
                    <span className="block text-[8px] font-extrabold tracking-[0.16em] text-[#008FCB] uppercase">
                      {item.category}
                    </span>
                    <p className="mt-1 font-heading text-sm leading-tight font-extrabold tracking-[-0.02em] text-[#102A40] transition-colors duration-300 group-hover:text-[#008FCB] sm:text-base">
                      {item.title}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="shrink-0 text-[#008FCB] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#102A40]/12 pt-4 text-[9px] font-extrabold tracking-[0.18em] text-[#142B3D]/45 uppercase">
          <span className="inline-flex items-center gap-2">
            <span className="font-mono text-[#008FCB]">01 / 03</span>
            Documented field work
          </span>
          <span className="hidden sm:inline">
            Residential · Commercial · Agricultural
          </span>
        </div>
      </div>
    </section>
  );
}
