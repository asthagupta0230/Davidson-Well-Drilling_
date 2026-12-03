const contourRings = [
  { rx: 58, ry: 38, cx: 388, cy: 300, rot: -22 },
  { rx: 96, ry: 64, cx: 384, cy: 304, rot: -21 },
  { rx: 136, ry: 92, cx: 380, cy: 308, rot: -20 },
  { rx: 178, ry: 122, cx: 376, cy: 312, rot: -18 },
  { rx: 222, ry: 154, cx: 372, cy: 316, rot: -17 },
  { rx: 268, ry: 188, cx: 368, cy: 320, rot: -15 },
  { rx: 316, ry: 224, cx: 364, cy: 324, rot: -13 },
  { rx: 366, ry: 262, cx: 360, cy: 328, rot: -11 },
  { rx: 418, ry: 302, cx: 356, cy: 332, rot: -9 },
  { rx: 472, ry: 344, cx: 352, cy: 336, rot: -7 },
  { rx: 528, ry: 388, cx: 348, cy: 340, rot: -5 },
];

export function Contours({ className = "" }) {
  return (
    <svg viewBox="0 0 800 640" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {contourRings.map((ring) => (
          <ellipse
            key={`${ring.rx}-${ring.ry}`}
            cx={ring.cx}
            cy={ring.cy}
            rx={ring.rx}
            ry={ring.ry}
            transform={`rotate(${ring.rot} ${ring.cx} ${ring.cy})`}
          />
        ))}
        <path d="M-20 96C120 70 220 130 340 104s240-64 480-30" strokeWidth="1.4" />
        <path d="M-20 128C130 104 230 158 350 134s250-52 470-22" strokeDasharray="2 7" />
        <path d="M-20 596c150-38 250 8 360-22s250-66 480-28" strokeWidth="1.4" />
        <path d="M-20 624c150-34 250 8 360-20s250-60 480-24" strokeDasharray="2 7" />
      </g>
    </svg>
  );
}

function Marker({ x, y, n }) {
  return (
    <g>
      <circle cx={x} cy={y} r="11" fill="var(--color-ink)" />
      <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontFamily="var(--font-sans)" fontWeight="600" fill="var(--color-paper)">
        {n}
      </text>
    </g>
  );
}

function LegendNumber({ n }) {
  return <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-[0.6875rem] font-semibold text-paper">{n}</span>;
}

export function WellDiagram({ className = "" }) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-lg border border-line bg-paper p-3 sm:p-5">
        <svg
          viewBox="0 0 520 600"
          className="h-auto w-full"
          role="img"
          aria-label="Cross-section of a drilled water well showing the wellhead, casing, static water level, submersible pump and water-bearing zone."
        >
          <rect x="0" y="110" width="520" height="62" fill="var(--color-line)" fillOpacity="0.22" />
          <rect x="0" y="172" width="520" height="98" fill="var(--color-line)" fillOpacity="0.36" />
          <rect x="0" y="270" width="520" height="112" fill="var(--color-line)" fillOpacity="0.5" />
          <rect x="0" y="382" width="520" height="218" fill="var(--color-line)" fillOpacity="0.65" />

          <g stroke="var(--color-ink)" strokeOpacity="0.12" fill="none">
            <path d="M0 158c70-10 130 8 200 0s170-12 320 2" />
            <path d="M0 214c90 8 160-10 250-2s190 16 270 4" />
            <path d="M0 322c60-14 140 4 220-4s180-12 300 2" />
            <path d="M0 398c80-10 160 10 250 2s180-12 270 0" />
          </g>

          <g fill="var(--color-ink)" fillOpacity="0.16">
            {Array.from({ length: 46 }).map((_, index) => {
              const x = 20 + ((index * 71) % 480);
              const y = 420 + ((index * 53) % 150);
              return <circle key={index} cx={x} cy={y} r={1.6 + (index % 3) * 0.7} />;
            })}
          </g>

          <path d="M0 110h520" stroke="var(--color-ink)" strokeWidth="1.8" />
          <g stroke="var(--color-brand)" strokeWidth="1.4" strokeLinecap="round">
            <path d="M28 110v-9M44 110v-6M60 110v-11M76 110v-7M444 110v-8M460 110v-11M476 110v-6M492 110v-9" />
          </g>

          <rect x="300" y="96" width="36" height="390" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="1.6" />
          <rect x="310" y="300" width="16" height="186" fill="var(--color-brand)" fillOpacity="0.55" />
          <rect x="310" y="96" width="16" height="204" fill="var(--color-brand-bright)" fillOpacity="0.3" />

          <rect x="290" y="76" width="56" height="22" rx="2" fill="var(--color-ink)" />
          <rect x="296" y="68" width="44" height="10" rx="2" fill="var(--color-ink)" fillOpacity="0.85" />

          <rect x="306" y="392" width="12" height="46" rx="5" fill="var(--color-brand)" />
          <path d="M312 118v274" stroke="var(--color-ink)" strokeWidth="1.4" />
          <path d="M312 438v36" stroke="var(--color-ink)" strokeWidth="1.4" strokeOpacity="0.35" />

          <path d="M232 300h250" stroke="var(--color-brand)" strokeWidth="1.4" strokeDasharray="5 6" />

          <g stroke="var(--color-ink)" strokeOpacity="0.4" strokeWidth="1">
            <path d="M367 86h34" />
            <path d="M367 190h34" />
            <path d="M253 300h34" />
            <path d="M367 412h40" />
            <path d="M438 498h28" />
          </g>

          <Marker x={410} y={86} n="1" />
          <Marker x={410} y={190} n="2" />
          <Marker x={238} y={300} n="3" />
          <Marker x={418} y={412} n="4" />
          <Marker x={476} y={498} n="5" />
        </svg>
      </div>
      <figcaption className="mt-5">
        <ol className="grid gap-x-8 gap-y-2.5 text-[0.8125rem] leading-5 text-ink/70 sm:grid-cols-2">
          <li className="flex items-start gap-2.5">
            <LegendNumber n="1" />
            Wellhead and cap at the surface
          </li>
          <li className="flex items-start gap-2.5">
            <LegendNumber n="2" />
            Casing down through the overburden
          </li>
          <li className="flex items-start gap-2.5">
            <LegendNumber n="3" />
            Static water level inside the well
          </li>
          <li className="flex items-start gap-2.5">
            <LegendNumber n="4" />
            Submersible pump and drop pipe
          </li>
          <li className="flex items-start gap-2.5">
            <LegendNumber n="5" />
            Water-bearing fractures in the rock
          </li>
        </ol>
        <p className="mt-4 text-xs leading-5 text-ink/70">
          A simplified illustration of typical components, not to scale. Well design depends on the site.
        </p>
      </figcaption>
    </figure>
  );
}

export function GroundLoopDiagram({ className = "" }) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-lg border border-line bg-paper p-3 sm:p-5">
        <svg
          viewBox="0 0 520 440"
          className="h-auto w-full"
          role="img"
          aria-label="Diagram of a vertical geothermal ground loop: boreholes drilled beside a house, U-shaped loop piping, a header trench to the heat pump, and indoor equipment."
        >
          <rect x="0" y="132" width="520" height="308" fill="var(--color-line)" fillOpacity="0.18" />
          <rect x="0" y="132" width="520" height="40" fill="var(--color-line)" fillOpacity="0.3" />
          <rect x="0" y="318" width="520" height="122" fill="var(--color-line)" fillOpacity="0.45" />
          <path d="M0 132h520" stroke="var(--color-brand)" strokeWidth="1.8" />

          <g stroke="var(--color-brand)" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.7">
            <path d="M22 132v-8M40 132v-5M58 132v-10M76 132v-6M448 132v-9M466 132v-6M484 132v-10M502 132v-5" />
          </g>

          <path d="M46 132V76h152v56" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="1.6" />
          <path d="M36 78 122 34l86 44Z" fill="var(--color-brand)" />
          <rect x="168" y="94" width="26" height="36" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="1.4" />
          <path d="M181 94V76" stroke="var(--color-ink)" strokeWidth="1.4" />

          <rect x="72" y="96" width="34" height="26" rx="2" fill="var(--color-brand)" stroke="var(--color-ink)" strokeWidth="1.2" />
          <path d="M106 122v10M72 108h-14" stroke="var(--color-ink)" strokeWidth="1.2" />

          <path d="M128 132v22h210" fill="none" stroke="var(--color-brand)" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M128 132v22h210" fill="none" stroke="var(--color-ink)" strokeWidth="0.8" strokeDasharray="3 6" />
          <path d="M344 154v-22" stroke="var(--color-brand)" strokeWidth="3.2" strokeLinecap="round" />

          {[262, 332, 402].map((x, index) => (
            <g key={x}>
              <rect x={x - 13} y="132" width="26" height="252" fill="var(--color-paper)" fillOpacity="0.55" />
              <path d={`M${x} 132v218c0 12 14 12 14 0`} fill="none" stroke="var(--color-brand)" strokeWidth="3" strokeLinecap="round" />
              <path d={`M${x + 20} 132v218c0 12 -14 12 -14 0`} fill="none" stroke="var(--color-brand)" strokeWidth="3" strokeLinecap="round" />
              <circle cx={x + 12} cy="132" r="4" fill="var(--color-paper)" stroke="var(--color-brand)" strokeWidth="2" />
              <path d={`M${x + 4} 132c0 32 -10 46 -12 60`} fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeOpacity="0.7" />
              {index < 2 && (
                <path d={`M${x + 26} 148h${62 - 30}`} stroke="var(--color-brand)" strokeWidth="2.4" strokeLinecap="round" />
              )}
            </g>
          ))}

          <g stroke="var(--color-ink)" strokeOpacity="0.25" strokeWidth="1">
            <path d="M0 212h520" />
            <path d="M0 286h520" />
            <path d="M0 366h520" />
          </g>

          <g fill="var(--color-ink)" fillOpacity="0.14">
            {Array.from({ length: 30 }).map((_, index) => {
              const x = 24 + ((index * 83) % 470);
              const y = 388 + ((index * 37) % 46);
              return <circle key={index} cx={x} cy={y} r={1.4 + (index % 3) * 0.6} />;
            })}
          </g>
        </svg>
      </div>
      <figcaption className="mt-5">
        <ul className="grid gap-x-8 gap-y-2.5 text-[0.8125rem] leading-5 text-ink/70 sm:grid-cols-2">
          <li className="flex items-start gap-2.5">
            <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-brand" />
            Vertical boreholes — Davidson
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-brand" />
            Down-hole loop piping — Davidson
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-brand" />
            Header to the heat pump — coordinated
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-brand" />
            Indoor equipment and commissioning — HVAC contractor
          </li>
        </ul>
        <p className="mt-4 text-xs leading-5 text-ink/70">
          A simplified diagram, not to scale. Loop design and equipment scope are confirmed with your geothermal or HVAC contractor.
        </p>
      </figcaption>
    </figure>
  );
}

export function ServiceAreaArt({ className = "" }) {
  return (
    <div className={`relative overflow-hidden rounded-lg bg-ink ${className}`}>
      <Contours className="pointer-events-none absolute inset-0 h-full w-full text-brand-bright/20" />
      <svg viewBox="0 0 560 440" className="relative h-auto w-full" aria-hidden="true" focusable="false">
        <path d="M-20 300c80-40 120-8 180-52s90-96 170-80 120 78 250 30" fill="none" stroke="var(--color-brand-bright)" strokeWidth="2.2" strokeOpacity="0.65" />
        <path d="M-20 318c80-38 118-10 178-54s92-92 170-76 122 74 252 28" fill="none" stroke="var(--color-brand-bright)" strokeWidth="1.2" strokeOpacity="0.4" />
        <g stroke="var(--color-paper)" strokeOpacity="0.35" strokeWidth="1" fill="none">
          <circle cx="258" cy="222" r="16" />
          <circle cx="258" cy="222" r="30" strokeDasharray="2 5" />
        </g>
        <circle cx="258" cy="222" r="6" fill="var(--color-brand)" />
        <circle cx="258" cy="222" r="2.4" fill="var(--color-paper)" />
      </svg>
      <div className="pointer-events-none absolute inset-0">
        <span className="absolute left-[32%] top-[54%] whitespace-nowrap text-[0.5625rem] font-semibold uppercase tracking-[0.12em] text-paper/80 sm:left-[36%] sm:top-[56%] sm:text-xs sm:tracking-[0.18em]">
          Turnerville
        </span>
        <span className="absolute right-[4%] top-[18%] whitespace-nowrap text-right text-[0.5625rem] font-semibold uppercase tracking-[0.12em] text-paper/70 sm:top-[20%] sm:text-[0.6875rem] sm:tracking-[0.18em]">
          Northeast Georgia
        </span>
        <span className="absolute right-[4%] top-[76%] whitespace-nowrap text-right text-[0.5625rem] font-semibold uppercase tracking-[0.12em] text-paper/70 sm:top-[74%] sm:text-[0.6875rem] sm:tracking-[0.18em]">
          Western South Carolina
        </span>
      </div>
    </div>
  );
}

export function StrataRule({ className = "" }) {
  return (
    <svg viewBox="0 0 1200 24" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M0 6c120-8 240 6 360 0s240-10 360-2 240 12 480 2" />
        <path d="M0 13c130-6 250 8 380 2s250-12 380-4 200 10 440 0" strokeOpacity="0.55" />
        <path d="M0 20c140-6 260 6 400 2s260-10 380-4 220 8 420 0" strokeOpacity="0.3" />
      </g>
    </svg>
  );
}
