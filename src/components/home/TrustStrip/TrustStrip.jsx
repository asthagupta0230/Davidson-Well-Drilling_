import { Link } from "react-router-dom";
import { companyInfo } from "../../../data/navigation.js";

export default function TrustStrip() {
  return (
    <section
      aria-label="Company overview"
      className="border-b border-[#102A40]/10 bg-[#F2F8FC] text-[#102A40]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-b border-[#102A40]/10 py-5 sm:border-r sm:pr-6 lg:border-b-0 lg:py-6">
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#008FCB] uppercase">
              Established
            </p>
            <p className="mt-1.5 font-heading text-xl font-extrabold tabular-nums text-[#102A40]">
              Since {companyInfo.established}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#142B3D]/75">
              Serving residential and commercial property owners for over five decades.
            </p>
          </div>

          <div className="border-b border-[#102A40]/10 py-5 sm:pl-6 lg:border-b-0 lg:border-r lg:px-6 lg:py-6">
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#008FCB] uppercase">
              Coverage Area
            </p>
            <p className="mt-1.5 font-heading text-base font-extrabold text-[#102A40]">
              NE Georgia &amp; Upstate SC
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#142B3D]/75">
              Local knowledge of regional rock formations and groundwater zones.
            </p>
          </div>

          <div className="border-b border-[#102A40]/10 py-5 sm:border-b-0 sm:border-r sm:pr-6 lg:px-6 lg:py-6">
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#008FCB] uppercase">
              Core Capabilities
            </p>
            <p className="mt-1.5 font-heading text-base font-extrabold text-[#102A40]">
              Wells, Pumps &amp; Geothermal
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#142B3D]/75">
              Fresh water wells, hydrofracturing, pump service, and vertical ground loops.
            </p>
          </div>

          <div className="py-5 sm:pl-6 lg:py-6">
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#008FCB] uppercase">
              Direct Office Line
            </p>
            <a
              href={companyInfo.phoneHref}
              className="mt-1.5 inline-block font-heading text-xl font-extrabold tabular-nums text-[#102A40] transition-colors hover:text-[#008FCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
            >
              {companyInfo.phoneDisplay}
            </a>
            <p className="mt-1 text-xs text-[#142B3D]/75">
              <Link
                to="/request-estimate"
                className="font-semibold text-[#008FCB] underline-offset-4 hover:underline"
              >
                Or request an estimate online
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
