import { Phone } from "lucide-react";
import Button from "../common/Button.jsx";
import { companyInfo } from "../../data/navigation.js";

export default function ServiceCTA() {
  return (
    <section className="relative overflow-hidden bg-[#F2F8FC] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -top-24 -right-24 size-[380px] rounded-full border border-[#03AFF7]/20 shadow-[0_0_0_32px_rgba(3,175,247,.04),0_0_0_68px_rgba(3,175,247,.03)]" />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-3 text-[10px] font-extrabold tracking-[0.24em] text-[#008FCB] uppercase">
              <span className="h-px w-8 bg-[#03AFF7]" />
              Next step
            </span>
            <h2 className="mt-5 font-heading text-[clamp(44px,8vw,110px)] leading-[0.86] font-extrabold tracking-[-0.065em] text-[#102A40]">
              Ready to go
              <br />
              <span className="font-display font-semibold italic tracking-[-0.05em] text-[#008FCB]">
                below?
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:pb-3">
            <p className="max-w-[360px] text-sm leading-[1.8] text-[#142B3D]/80 sm:text-base">
              Tell us about your property and what you need from the ground.
              Davidson Well Drilling has served the region since{" "}
              {companyInfo.established}.
            </p>
            <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
              <Button to="/request-estimate">Request an Estimate</Button>
              <a
                href={companyInfo.phoneHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border border-[#102A40]/20 bg-white px-5 text-xs font-extrabold tracking-[0.04em] text-[#102A40] transition-colors hover:border-[#008FCB] hover:text-[#008FCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
              >
                <Phone size={15} className="text-[#008FCB]" aria-hidden="true" />
                <span className="tabular-nums">{companyInfo.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#102A40]/12 pt-5 text-[10px] font-extrabold tracking-[0.16em] text-[#142B3D]/60 uppercase">
          <span>{companyInfo.serviceRegionSummary}</span>
          <span className="size-1 rotate-45 bg-[#03AFF7]" />
          <span>Fresh water wells</span>
          <span className="size-1 rotate-45 bg-[#03AFF7]" />
          <span>Pumps &amp; service</span>
          <span className="size-1 rotate-45 bg-[#03AFF7]" />
          <span>Geothermal loops</span>
        </div>
      </div>
    </section>
  );
}
