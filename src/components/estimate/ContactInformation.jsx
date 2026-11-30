import { MapPin, Phone } from "lucide-react";
import { companyInfo } from "../../data/navigation.js";

export default function ContactInformation() {
  return (
    <div className="lg:sticky lg:top-28">
      <div className="overflow-hidden border border-[#102A40]/12 bg-white">
        <div className="flex items-center justify-between gap-3 border-b border-[#102A40]/10 bg-[#F2F8FC] px-5 py-3">
          <span className="text-[9px] font-extrabold tracking-[0.2em] text-[#008FCB] uppercase">
            Direct contact
          </span>
          <span className="font-mono text-[9px] font-bold text-[#142B3D]/40 tabular-nums">
            Est. 1973
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <h2 className="font-heading text-[clamp(1.6rem,3vw,2.1rem)] leading-[1.05] font-extrabold tracking-[-0.045em] text-[#102A40]">
            Speak directly with{" "}
            <span className="font-display font-semibold text-[#008FCB] italic">
              the crew.
            </span>
          </h2>
          <p className="mt-3 text-[13.5px] leading-[1.8] text-[#142B3D]/75">
            Share your property location and service requirements using the
            form, or call the office to discuss well drilling, pump work,
            hydrofracturing, or a geothermal ground loop.
          </p>

          <a
            href={companyInfo.phoneHref}
            className="group mt-6 flex items-center gap-3.5 border-y border-[#102A40]/12 py-4 transition-colors hover:border-[#03AFF7]"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#03AFF7]/30 bg-[#F2F8FC] text-[#008FCB] transition-colors group-hover:border-[#03AFF7] group-hover:bg-[#03AFF7] group-hover:text-white">
              <Phone size={17} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[8px] font-extrabold tracking-[0.2em] text-[#142B3D]/45 uppercase">
                Telephone
              </span>
              <span className="mt-0.5 block font-heading text-xl font-extrabold text-[#102A40] tabular-nums transition-colors group-hover:text-[#008FCB]">
                {companyInfo.phoneDisplay}
              </span>
            </span>
          </a>

          <div className="mt-4 flex items-start gap-3.5">
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#102A40]/10 bg-[#F2F8FC] text-[#008FCB]">
              <MapPin size={17} aria-hidden="true" />
            </span>
            <div>
              <span className="block text-[8px] font-extrabold tracking-[0.2em] text-[#142B3D]/45 uppercase">
                Service region
              </span>
              <p className="mt-0.5 font-heading text-[13.5px] leading-snug font-extrabold text-[#102A40]">
                Northeast Georgia &amp; Upstate South Carolina
              </p>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden bg-[#0A2233] px-5 py-5 text-white sm:px-6">
          <div className="home-blueprint-grid pointer-events-none absolute inset-0 opacity-10" aria-hidden="true" />
          <div className="relative flex items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[8px] font-bold tracking-[0.18em] text-[#8CE0FF] uppercase">
                Borehole reference
              </span>
              <p className="mt-1.5 font-heading text-[12.5px] leading-snug font-extrabold text-white/85">
                Overburden → casing → water-bearing zone
              </p>
            </div>
            <svg
              viewBox="0 0 96 84"
              fill="none"
              className="h-[64px] w-[74px] shrink-0"
              aria-hidden="true"
            >
              <line x1="0" y1="14" x2="96" y2="14" stroke="#8CE0FF" strokeOpacity=".55" strokeWidth="1.4" />
              <path d="M48 6 V78" stroke="#03AFF7" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M48 38 L24 30 M48 54 L72 44" stroke="#03AFF7" strokeOpacity=".65" strokeWidth="1.6" />
              <rect x="41" y="14" width="14" height="64" stroke="#8CE0FF" strokeOpacity=".4" strokeWidth="1" />
              <circle cx="48" cy="14" r="3.4" fill="#03AFF7" />
            </svg>
          </div>
        </div>
      </div>

      <p className="mt-3 text-[10px] leading-relaxed text-[#142B3D]/50">
        Davidson Well Drilling, Inc. · {companyInfo.serviceRegionSummary}
      </p>
    </div>
  );
}
