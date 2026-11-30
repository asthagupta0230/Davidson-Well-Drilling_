import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { companyInfo } from "../../../data/navigation.js";

export default function FinalCTA() {
  return (
    <section className="bg-[#F2F8FC] pt-4 pb-14 text-[#102A40] sm:pb-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden bg-[#102A40] px-5 py-11 text-white sm:px-9 sm:py-14 lg:px-12 lg:py-16">
          <div className="home-blueprint-grid pointer-events-none absolute inset-0 opacity-[0.14]" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-16 select-none font-heading text-[30vw] leading-none font-extrabold tracking-[-0.09em] text-white/[0.035] lg:text-[22rem]"
          >
            1973
          </span>

          <div className="relative grid gap-9 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-3 text-[9px] font-extrabold tracking-[0.24em] text-[#03AFF7] uppercase sm:text-[10px]">
                <span className="h-px w-7 bg-[#03AFF7]" />
                Start a project
              </span>

              <h2 className="mt-4 max-w-[560px] font-heading text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] font-extrabold tracking-[-0.065em] text-white">
                Let&apos;s go{" "}
                <span className="font-display font-semibold tracking-[-0.045em] text-[#03AFF7] italic">
                  below.
                </span>
              </h2>

              <p className="mt-5 max-w-[440px] text-sm leading-[1.8] text-white/65 sm:text-[15px]">
                Share your property location and water or geothermal objective.
                We&apos;ll review the site and outline the right scope.
              </p>
            </div>

            <div className="lg:col-span-5 lg:justify-self-end lg:w-full lg:max-w-[340px]">
              <div className="flex flex-col gap-2.5">
                <Link
                  to="/request-estimate"
                  className="group inline-flex min-h-12 items-center justify-between gap-3 bg-[#03AFF7] px-5 py-3.5 text-[13px] font-extrabold text-[#102A40] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
                >
                  Request an estimate
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <a
                  href={companyInfo.phoneHref}
                  className="group inline-flex min-h-12 items-center justify-between gap-3 border border-white/20 px-5 py-3.5 text-[13px] font-bold text-white transition-colors hover:border-[#03AFF7] hover:text-[#8CE0FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Phone size={15} className="text-[#03AFF7]" aria-hidden="true" />
                    <span className="tabular-nums">{companyInfo.phoneDisplay}</span>
                  </span>
                  <span className="text-[8px] font-extrabold tracking-[0.16em] text-white/35 uppercase">
                    Call
                  </span>
                </a>
              </div>

              <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-white/45">
                <MapPin size={13} className="mt-0.5 shrink-0 text-[#03AFF7]/70" aria-hidden="true" />
                Serving {companyInfo.serviceRegionSummary}
              </p>
            </div>
          </div>

          <div className="relative mt-10 grid grid-cols-3 gap-px border-t border-white/15 pt-5 text-[9px] font-extrabold tracking-[0.16em] text-white/40 uppercase sm:text-[10px]">
            <span>Est. 1973</span>
            <span className="text-center">Wells · Pumps · Loops</span>
            <span className="text-right">Two states</span>
          </div>
        </div>
      </div>
    </section>
  );
}
