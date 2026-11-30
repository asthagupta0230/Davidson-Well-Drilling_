import { companyInfo } from "../../data/navigation.js";

export default function CompanyStory() {
  return (
    <section className="border-t border-[#102A40]/10 bg-[#F2F8FC] py-12 sm:py-16 lg:py-18">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <span className="text-[10px] font-extrabold tracking-[0.18em] text-[#008FCB] uppercase">
              COMPANY IDENTITY · EST. 1973
            </span>
            <h2 className="mt-3 font-heading text-[clamp(32px,4.5vw,56px)] font-extrabold leading-[0.98] tracking-[-0.055em] text-[#102A40] [text-wrap:balance]">
              Grounded in local know-how.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="max-w-[690px] text-sm leading-[1.75] text-[#142B3D]/80 sm:text-base">
              Since 1973, Davidson Well Drilling has handled water well, pump, hydrofracturing, and geothermal work across Northeast Georgia and Upstate South Carolina.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#102A40]/12 pt-5">
              <span className="mr-1 text-[9px] font-extrabold tracking-[0.16em] text-[#008FCB] uppercase">
                Core work
              </span>
              {companyInfo.coreServicesList.slice(0, 5).map((service) => (
                <span
                  key={service}
                  className="rounded-full border border-[#03AFF7]/30 bg-white px-3 py-1.5 text-[10px] font-bold text-[#102A40] sm:text-xs"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
