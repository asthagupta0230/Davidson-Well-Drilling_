import { useRef } from "react";
import { MapPin, Phone } from "lucide-react";
import { companyInfo } from "../../data/navigation.js";
import { useGsapContext } from "../../animations/pageAnimations.js";

export default function ServiceArea() {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, ({ gsap, prefersReducedMotion, scope }) => {
    if (prefersReducedMotion) return;

    gsap.from(scope.querySelectorAll(".region-item"), {
      opacity: 0,
      y: 22,
      duration: 0.7,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: { trigger: scope, start: "top 80%", once: true },
    });
  });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#102A40] py-14 text-white sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(3,175,247,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(3,175,247,0.12)_1px,transparent_1px)] [background-size:64px_64px]"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="region-item inline-flex items-center gap-3 text-[9px] font-extrabold tracking-[0.2em] text-[#8CE0FF] uppercase sm:text-[10px]">
              <span className="h-px w-6 bg-[#03AFF7]" />
              Service region
            </div>

            <h2 className="region-item mt-3 max-w-[520px] font-heading text-[clamp(30px,4.2vw,50px)] leading-[0.96] font-extrabold tracking-[-0.055em] text-white [text-wrap:balance]">
              Northeast Georgia.{" "}
              <span className="font-display font-semibold text-[#8CE0FF] italic">
                Upstate South Carolina.
              </span>
            </h2>

            <p className="region-item mt-4 max-w-[500px] text-sm leading-[1.8] text-white/70">
              Local bedrock knowledge built through field work in the region
              since {companyInfo.established}.
            </p>

            {/* Two compact region tickets */}
            <div className="region-item mt-6 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
              {companyInfo.serviceRegions.map((region, index) => (
                <div
                  key={region}
                  className="group flex items-start gap-3 rounded-[6px] border border-white/12 bg-white/[0.04] p-3.5 transition-colors hover:border-[#03AFF7]/60 hover:bg-white/[0.08]"
                >
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-[#03AFF7]/40 text-[#03AFF7]">
                    <MapPin size={13} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[8px] font-bold tabular-nums text-white/40">
                      0{index + 1}
                    </span>
                    <span className="mt-0.5 block font-heading text-sm leading-tight font-extrabold text-white">
                      {region}
                    </span>
                    <span className="mt-1 block text-[10px] leading-snug text-white/55">
                      Wells, pumps &amp; loops
                    </span>
                  </span>
                </div>
              ))}
            </div>

            <a
              href={companyInfo.phoneHref}
              className="region-item mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-[#8CE0FF] transition-colors hover:text-white"
            >
              <Phone size={14} aria-hidden="true" />
              <span className="tabular-nums">{companyInfo.phoneDisplay}</span>
              <span className="font-semibold text-white/50">
                — confirm service for your site
              </span>
            </a>
          </div>

          {/* Compact coordinate card */}
          <div className="lg:col-span-6">
            <div className="region-item relative overflow-hidden rounded-[8px] border border-white/12 bg-[#142B3D] p-3 sm:p-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[8px] font-extrabold tracking-[0.18em] text-[#8CE0FF] uppercase">
                <span>Service coordinates</span>
                <span className="tabular-nums text-white/45">Two states</span>
              </div>

              <svg
                viewBox="0 0 460 240"
                fill="none"
                className="mt-2 w-full"
                role="img"
                aria-label="Northeast Georgia and Upstate South Carolina service region diagram"
              >
                <defs>
                  <pattern
                    id="region-grid"
                    width="28"
                    height="28"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 28 0 L 0 0 0 28"
                      fill="none"
                      stroke="#03AFF7"
                      strokeOpacity="0.12"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="460" height="240" fill="url(#region-grid)" />

                <circle
                  cx="230"
                  cy="120"
                  r="88"
                  stroke="#03AFF7"
                  strokeOpacity="0.22"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="230"
                  cy="120"
                  r="54"
                  stroke="#03AFF7"
                  strokeOpacity="0.14"
                />

                <path
                  d="M150 152 C 186 120, 214 108, 246 100 S 300 78, 318 74"
                  stroke="#03AFF7"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                <g>
                  <circle cx="150" cy="152" r="15" fill="#03AFF7" fillOpacity="0.14" />
                  <circle cx="150" cy="152" r="5" fill="#03AFF7" />
                  <text x="150" y="182" fill="#FFFFFF" fontSize="10" fontWeight="800" textAnchor="middle">
                    NORTHEAST GEORGIA
                  </text>
                </g>

                <g>
                  <circle cx="318" cy="74" r="15" fill="#8CE0FF" fillOpacity="0.14" />
                  <circle cx="318" cy="74" r="5" fill="#8CE0FF" />
                  <text x="318" y="52" fill="#8CE0FF" fontSize="10" fontWeight="800" textAnchor="middle">
                    UPSTATE SOUTH CAROLINA
                  </text>
                </g>

                <text x="12" y="228" fill="#FFFFFF" fillOpacity="0.35" fontSize="8" fontWeight="700" letterSpacing="1.5">
                  FIELD SERVICE RADIUS
                </text>
                <text x="448" y="228" fill="#03AFF7" fontSize="8" fontWeight="700" textAnchor="end" letterSpacing="1.5">
                  SINCE 1973
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
