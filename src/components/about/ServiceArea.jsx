import { MapPin, Phone } from "lucide-react";
import { companyInfo } from "../../data/navigation.js";

export default function ServiceArea() {
  return (
    <section className="bg-[#102A40] py-12 text-white sm:py-16 lg:py-18">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <span className="text-[10px] font-bold tracking-[0.18em] text-[#03AFF7] uppercase">
              SERVICE REGION
            </span>
            <h2 className="mt-3 font-heading text-[clamp(32px,4.5vw,54px)] font-extrabold leading-[0.98] tracking-[-0.05em] text-white [text-wrap:balance]">
              Northeast Georgia. Upstate South Carolina.
            </h2>
            <p className="mt-4 max-w-[550px] text-sm leading-[1.75] text-white/75 sm:text-base">
              Local bedrock knowledge built through field work in the region since 1973.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {companyInfo.serviceRegions.map((region) => (
                <div
                  key={region}
                  className="rounded-[12px] border border-white/10 bg-white/5 p-4 transition-colors hover:border-[#03AFF7]/50 hover:bg-white/10"
                >
                  <MapPin size={18} className="text-[#03AFF7]" />
                  <h3 className="mt-2 font-heading text-lg font-bold text-white">
                    {region}
                  </h3>
                  <p className="mt-1 text-xs text-white/75">
                    Well drilling, pump service &amp; geothermal loops
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <a
                href={companyInfo.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-extrabold text-[#8CE0FF] hover:text-white"
              >
                <Phone size={16} />
                Call {companyInfo.phoneDisplay} to confirm service for your site
              </a>
            </div>
          </div>

          {/* Clean Regional Coordinate Graphic */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[14px] border border-white/15 bg-[#142B3D] p-4 sm:p-7 lg:p-9">
              <svg
                viewBox="0 0 480 320"
                fill="none"
                className="w-full"
                aria-label="Northeast Georgia and Upstate South Carolina regional service graphic"
              >
                <circle
                  cx="240"
                  cy="160"
                  r="130"
                  stroke="#03AFF7"
                  strokeOpacity="0.3"
                  strokeDasharray="5 5"
                />
                <circle
                  cx="240"
                  cy="160"
                  r="85"
                  stroke="#03AFF7"
                  strokeOpacity="0.5"
                />
                {/* Connecting Regional Line */}
                <line
                  x1="155"
                  y1="185"
                  x2="325"
                  y2="135"
                  stroke="#03AFF7"
                  strokeWidth="2.5"
                />
                <circle cx="155" cy="185" r="8" fill="#03AFF7" />
                <circle cx="325" cy="135" r="8" fill="#FFFFFF" />

                <text x="95" y="215" fill="#FFFFFF" fontSize="13" fontWeight="800">
                  NORTHEAST GEORGIA
                </text>
                <text x="255" y="115" fill="#8CE0FF" fontSize="13" fontWeight="800">
                  UPSTATE SOUTH CAROLINA
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
