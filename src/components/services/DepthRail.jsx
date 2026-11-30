import { useEffect, useRef, useState } from "react";

function scrollToChapter(id) {
  const node = document.getElementById(id);
  if (!node) return;
  node.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * Interactive "descent" gauge: a floating depth rail on desktop and a
 * chapter pill on smaller screens. Tracks scroll position across the
 * service chapters and jumps to any chapter on click.
 */
export default function DepthRail({ chapters = [] }) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [inRange, setInRange] = useState(false);
  const frameRef = useRef(0);

  useEffect(() => {
    const measure = () => {
      frameRef.current = 0;
      const nodes = chapters
        .map((chapter) => document.getElementById(chapter.id))
        .filter(Boolean);
      if (!nodes.length) return;

      const anchor = window.innerHeight * 0.42;
      let current = 0;
      nodes.forEach((node, index) => {
        if (node.getBoundingClientRect().top <= anchor) current = index;
      });

      const first = nodes[0].getBoundingClientRect();
      const last = nodes[nodes.length - 1].getBoundingClientRect();
      const total = last.bottom - first.top;
      const passed = Math.min(Math.max(anchor - first.top, 0), Math.max(total, 1));

      setActive(current);
      setProgress(total > 0 ? passed / total : 0);
      setInRange(first.top < window.innerHeight && last.bottom > 0);
    };

    const onScroll = () => {
      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frameRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [chapters]);

  if (!chapters.length) return null;

  const current = chapters[active];

  return (
    <>
      {/* Desktop depth gauge */}
      <div
        aria-hidden={!inRange}
        className={`fixed top-1/2 left-4 z-30 hidden -translate-y-1/2 transition-opacity duration-500 xl:block ${
          inRange ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav
          aria-label="Service chapters"
          className="relative flex flex-col items-center gap-5 rounded-full border border-[#102A40]/10 bg-white/92 px-2.5 py-5 shadow-[0_18px_45px_rgba(16,42,64,.14)] backdrop-blur-md"
        >
          <span className="text-[8px] font-extrabold tracking-[0.2em] text-[#008FCB] uppercase [writing-mode:vertical-rl]">
            Descent
          </span>

          <span className="relative flex h-[180px] w-3 items-center justify-center">
            <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#102A40]/12" />
            <span
              className="absolute top-0 left-1/2 w-px -translate-x-1/2 bg-[#03AFF7]"
              style={{ height: `${Math.round(progress * 100)}%` }}
            />
            {chapters.map((chapter, index) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => scrollToChapter(chapter.id)}
                aria-label={`Jump to chapter ${chapter.number}, ${chapter.short}`}
                aria-current={index === active ? "true" : undefined}
                className="group absolute left-1/2 flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03AFF7]"
                style={{
                  top: `${
                    chapters.length === 1
                      ? 50
                      : (index / (chapters.length - 1)) * 100
                  }%`,
                }}
              >
                <span
                  className={`block size-1.5 rounded-full transition-all duration-300 ${
                    index === active
                      ? "scale-[1.9] bg-[#03AFF7]"
                      : "bg-[#102A40]/35 group-hover:bg-[#008FCB]"
                  }`}
                />
                <span className="pointer-events-none absolute left-7 rounded-[4px] bg-[#102A40] px-2 py-1 text-[9px] font-extrabold tracking-[0.14em] whitespace-nowrap text-white uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {chapter.number} · {chapter.short}
                </span>
              </button>
            ))}
          </span>

          <span className="font-heading text-[10px] font-extrabold tabular-nums text-[#102A40]">
            {current.number}
          </span>
        </nav>
      </div>

      {/* Mobile chapter pill */}
      <div
        className={`fixed inset-x-4 bottom-4 z-30 transition-all duration-500 xl:hidden ${
          inRange && active < chapters.length - 1
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-[420px] items-center gap-3 rounded-full border border-white/15 bg-[#102A40]/95 px-3 py-2.5 pl-4 text-white shadow-[0_16px_40px_rgba(16,42,64,.35)] backdrop-blur-md">
          <div className="min-w-0 flex-1">
            <span className="block text-[8px] font-extrabold tracking-[0.2em] text-[#8CE0FF] uppercase">
              {current.depth} · chapter {current.number}
            </span>
            <span className="block truncate font-heading text-xs font-extrabold">
              {current.short}
            </span>
          </div>
          <div className="relative h-9 w-16 overflow-hidden rounded-full bg-white/10">
            <span
              className="absolute inset-y-0 left-0 bg-[#03AFF7]/40"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
            <span className="absolute inset-0 grid place-items-center text-[10px] font-extrabold tabular-nums">
              {Math.round(progress * 100)}%
            </span>
          </div>
          <button
            type="button"
            onClick={() => scrollToChapter(chapters[active + 1]?.id)}
            className="grid size-9 shrink-0 place-items-center rounded-full bg-[#03AFF7] text-[#102A40] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8CE0FF]"
            aria-label={`Continue to ${chapters[active + 1]?.short}`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 4v15m0 0-6-6m6 6 6-6"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
