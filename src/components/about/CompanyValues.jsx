import Button from "../common/Button.jsx";
import SectionHeading from "../common/SectionHeading.jsx";

const principles = [
  {
    number: "01",
    title: "Dependable Water Solutions",
    text: "Water systems and geothermal loops, planned for the property.",
  },
  {
    number: "02",
    title: "Technical Expertise",
    text: "Drilling, hydrofracturing, pumps, and geothermal loops.",
  },
  {
    number: "03",
    title: "Direct Accountability",
    text: "Straightforward answers from estimate through completion.",
  },
];

export default function CompanyValues() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-18">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="HOW WE WORK"
              title="Built on craft."
              highlight="Guided by trust."
              description="Careful site work, clear answers, and regional experience since 1973."
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-7">
            {principles.map((p) => (
              <article key={p.number} className="group rounded-[14px] border border-[#102A40]/10 bg-[#F2F8FC] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#03AFF7]/45 hover:shadow-[0_14px_34px_rgba(16,42,64,.08)] sm:p-4 lg:p-5">
                <span className="font-heading text-xs font-extrabold tracking-[0.16em] text-[#008FCB]">
                  {p.number}
                </span>
                <div className="mt-5">
                  <h3 className="font-heading text-base font-extrabold leading-snug text-[#102A40] lg:text-lg">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.7] text-[#142B3D]/75 sm:text-[13px]">
                    {p.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* About Page Closing CTA */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[14px] bg-[#102A40] p-5 text-white sm:mt-10 sm:flex-row sm:items-center sm:p-7">
          <div>
            <span className="text-[10px] font-bold tracking-[0.18em] text-[#03AFF7] uppercase">
              START A CONVERSATION
            </span>
            <h3 className="mt-2 font-heading text-2xl font-extrabold text-white sm:text-3xl">
              Let&apos;s Talk About Your Project.
            </h3>
          </div>
          <Button to="/request-estimate">Request an Estimate</Button>
        </div>
      </div>
    </section>
  );
}
