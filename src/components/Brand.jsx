import { Link } from "../lib/router.jsx";

export function Logo({ light = false, className = "" }) {
  return (
    <Link
      to="/"
      className={`inline-flex min-w-0 shrink items-center gap-2.5 sm:gap-3 ${light ? "text-paper" : "text-ink"} ${className}`}
      aria-label="Davidson Well Drilling — home"
    >
      <svg
        viewBox="0 0 48 48"
        width="42"
        height="42"
        aria-hidden="true"
        focusable="false"
        className="size-9 shrink-0 sm:size-[42px]"
      >
        <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeOpacity="0.22" />
        <path d="M24 7v35" stroke="var(--color-brand)" strokeWidth="1.6" />
        <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
          <path d="M8.5 35.5c4-3.2 6.6-3.2 9.6-1s6.4 2.2 9.4-1 6.2-3.2 10.5-.4" strokeOpacity="0.65" />
          <path d="M9.5 29.5c4-3.2 6.6-3.2 9.6-1s6.4 2.2 9.4-1 6.2-3.2 10.5-.4" strokeOpacity="0.4" />
          <path d="M10.5 23.5c4-3.2 6.6-3.2 9.6-1s6.4 2.2 9.4-1 6.2-3.2 10.5-.4" strokeOpacity="0.22" />
        </g>
        <circle cx="24" cy="13.5" r="2.8" fill="var(--color-brand)" />
      </svg>
      <span className="min-w-0 leading-none">
        <span className="block truncate font-display text-[0.9375rem] font-semibold tracking-[0.1em] sm:text-[1.0625rem] sm:tracking-[0.13em]">
          DAVIDSON
        </span>
        <span className="mt-[0.35rem] hidden text-[0.5rem] font-semibold uppercase tracking-[0.2em] opacity-70 sm:block">
          Well Drilling, Inc. · Turnerville, GA
        </span>
      </span>
    </Link>
  );
}
