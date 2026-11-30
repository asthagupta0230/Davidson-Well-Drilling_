import { Link } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";
import { companyInfo } from "../../../data/navigation.js";
import AnimatedNumber from "./AnimatedNumber.jsx";

const STATS = [
  {
    value: 50,
    suffix: "+",
    label: "Years in the field",
    note: `Continuously serving since ${companyInfo.established}.`,
  },
  {
    value: 2,
    pad: 2,
    label: "States covered",
    note: "Northeast Georgia & Upstate South Carolina.",
  },
  {
    value: 7,
    pad: 2,
    label: "Service lines",
    note: "Wells, pumps, fracture work & geothermal loops.",
  },
  {
    value: 1973,
    label: "Year established",
    note: "Independent, locally operated, field-led.",
  },
];

export default function TrustStrip() {
  return (
    <section
      id="credentials"
      aria-label="Company credentials"
      className="relative border-b border-[#102A40]/10 bg-white text-[#102A40]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`relative border-[#102A40]/10 px-4 py-6 sm:px-6 sm:py-8 lg:px-7 ${
                index % 2 === 1 ? "border-l" : ""
              } ${index >= 2 ? "border-t lg:border-t-0" : ""} ${
                index > 0 ? "lg:border-l" : ""
              }`}
            >
              <div className="flex items-center justify-between text-[8px] font-extrabold tracking-[0.22em] text-[#142B3D]/40 uppercase">
                <span>0{index + 1}</span>
                <span aria-hidden="true" className="h-px w-6 bg-[#03AFF7]/50" />
              </div>
              <p className="mt-4 font-heading text-[clamp(2rem,3.4vw,3.1rem)] leading-none font-extrabold tracking-[-0.06em] text-[#102A40]">
                <AnimatedNumber value={stat.value} pad={stat.pad} />
                {stat.suffix && (
                  <span className="text-[#03AFF7]">{stat.suffix}</span>
                )}
              </p>
              <p className="mt-2 text-[10px] font-extrabold tracking-[0.16em] text-[#102A40] uppercase sm:text-[11px]">
                {stat.label}
              </p>
              <p className="mt-1.5 max-w-[220px] text-[11px] leading-relaxed text-[#142B3D]/65 sm:text-xs">
                {stat.note}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-[#102A40]/10 py-4 text-[10px] font-bold tracking-[0.08em] text-[#142B3D]/70 uppercase sm:flex-row sm:items-center sm:justify-between sm:text-[11px]">
          <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[#008FCB]">Serving</span>
            {companyInfo.serviceRegionSummary}
          </span>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={companyInfo.phoneHref}
              className="inline-flex items-center gap-2 font-extrabold text-[#102A40] transition-colors hover:text-[#008FCB]"
            >
              <Phone size={13} className="text-[#03AFF7]" aria-hidden="true" />
              <span className="tabular-nums">{companyInfo.phoneDisplay}</span>
            </a>
            <Link
              to="/request-estimate"
              className="inline-flex items-center gap-1.5 text-[#008FCB] transition-colors hover:text-[#102A40]"
            >
              Request an estimate
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
