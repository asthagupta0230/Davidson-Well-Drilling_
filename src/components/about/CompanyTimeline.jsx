export default function CompanyTimeline() {
  const milestones = [
    {
      year: "1973",
      label: "ESTABLISHED",
      title: "Davidson Well Drilling, Inc. Founded",
      detail: "Fresh water well drilling and groundwater service.",
    },
    {
      year: "50+ YRS",
      label: "REGIONAL CONTINUITY",
      title: "Northeast Georgia & Upstate South Carolina",
      detail: "Regional bedrock and groundwater experience.",
    },
    {
      year: "TODAY",
      label: "FULL-SCOPE CAPABILITIES",
      title: "Water Wells, Pumps, Hydrofracturing & Geothermal Loops",
      detail: "Water wells, pumps, hydrofracturing, and geothermal loops.",
    },
  ];

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-18">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <span className="text-[10px] font-bold tracking-[0.18em] text-[#03AFF7] uppercase">
          HERITAGE &amp; CONTINUITY
        </span>
        <h2 className="mt-2 font-heading text-[clamp(30px,4.5vw,52px)] font-extrabold leading-[1] tracking-[-0.05em] text-[#102A40]">
          Five decades in the field.
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {milestones.map((item, index) => (
            <article key={item.year} className="group relative overflow-hidden rounded-[16px] border border-[#102A40]/10 bg-[#F2F8FC] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#03AFF7]/45 hover:shadow-[0_16px_38px_rgba(16,42,64,.09)] sm:p-6">
              <span className="absolute top-0 right-0 h-1 w-full origin-left scale-x-0 bg-[#03AFF7] transition-transform duration-500 group-hover:scale-x-100" />
              <span className="text-[9px] font-extrabold tracking-[0.16em] text-[#008FCB] uppercase">
                {item.label}
              </span>
              <p className="mt-3 font-display text-4xl font-bold tracking-[-0.06em] text-[#008FCB] sm:text-5xl">
                {item.year}
              </p>
              <h3 className="mt-3 font-heading text-base font-extrabold leading-snug text-[#102A40] sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-[1.65] text-[#142B3D]/75 sm:text-sm">
                {item.detail}
              </p>
              <span className="absolute right-5 bottom-5 font-mono text-[10px] font-bold text-[#102A40]/35">0{index + 1}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
