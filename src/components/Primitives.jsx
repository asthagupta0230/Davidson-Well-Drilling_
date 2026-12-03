import { useEffect, useRef, useState } from "react";
import { Link } from "../lib/router.jsx";
import { ArrowRight, Mail, Phone, Plus } from "./Icons.jsx";
import { Contours } from "./Art.jsx";
import { company } from "../data/site.js";

const cx = (...parts) => parts.filter(Boolean).join(" ");

const tones = {
  paper: "bg-paper text-ink",
  white: "bg-paper text-ink",
  sand: "border-y border-line/60 bg-paper text-ink",
  brand: "bg-ink text-paper",
  ink: "bg-ink text-paper",
  deep: "bg-ink text-paper",
};

export function Container({ className, children }) {
  return <div className={cx("container-page", className)}>{children}</div>;
}

export function Eyebrow({ children, light = false, className }) {
  return <p className={cx("eyebrow", light && "eyebrow-light text-paper/70", !light && "text-ink/70", className)}>{children}</p>;
}

export function Section({ id, tone = "paper", className, children }) {
  return (
    <section id={id} className={cx("section-pad relative overflow-clip py-16 sm:py-20 lg:py-28", tones[tone], className)}>
      {children}
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead, action, light = false, className, wide = false }) {
  return (
    <div className={cx("flex flex-col gap-8 md:flex-row md:items-end md:justify-between", className)}>
      <div className={cx(wide ? "max-w-4xl" : "max-w-2xl")}>
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        <h2 className={cx("mt-4 text-[clamp(2.15rem,4.2vw,3.6rem)] leading-[1.02]", light ? "text-paper" : "text-ink")}>{title}</h2>
        {lead && (
          <p className={cx("mt-5 max-w-2xl text-base leading-7", light ? "text-paper/75" : "text-ink/70")}>{lead}</p>
        )}
      </div>
      {action && <div className="shrink-0 md:pb-2">{action}</div>}
    </div>
  );
}

const buttonVariants = {
  /* Accent blue CTA paired with dark gray text (4.7:1). */
  primary: "border border-brand bg-brand-bright text-ink hover:bg-ink hover:text-paper",
  ink: "bg-ink text-paper hover:bg-brand-bright hover:text-ink",
  light: "bg-paper text-ink hover:bg-brand-bright hover:text-ink",
  outline: "border border-line text-ink hover:border-ink hover:bg-ink hover:text-paper",
  outlineLight: "border border-paper/50 text-paper hover:bg-paper hover:text-ink",
};

export function Button({ to, href, variant = "primary", size = "md", className, children, type = "button", ...rest }) {
  const classes = cx(
    "inline-flex items-center justify-center gap-2.5 rounded-full font-medium tracking-[-0.01em] transition-colors duration-200",
    size === "sm" ? "min-h-11 px-5 text-sm" : "min-h-12 px-6 text-[0.9375rem]",
    buttonVariants[variant],
    className,
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}

export function ArrowLink({ to, href, children, light = false, className }) {
  const classes = cx(
    "group inline-flex min-h-11 items-center gap-2 py-1 text-[0.9375rem] font-medium underline decoration-1 underline-offset-[6px] transition-colors duration-200",
    light
      ? "text-paper decoration-paper/25 hover:text-paper hover:decoration-brand"
      : "text-ink decoration-line hover:decoration-brand",
    className,
  );
  const content = (
    <>
      {children}
      <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
    </>
  );
  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={classes}>
      {content}
    </a>
  );
}

export function Reveal({ children, delay = 0, className, as: Tag = "div" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={cx("reveal", className)} data-visible={visible} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}

export function Seo({ title, description }) {
  useEffect(() => {
    document.title = title;
    if (!description) return;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);
  }, [title, description]);
  return null;
}

export function AsideCard({ label = "At a glance", items, footer }) {
  return (
    <div className="rounded-lg border border-line bg-paper p-6">
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink/70">{label}</p>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-[0.875rem] leading-6 text-ink/70">
            <span className="mt-2.5 size-1 shrink-0 rounded-full bg-brand" />
            {item}
          </li>
        ))}
      </ul>
      {footer && <div className="mt-5 border-t border-line pt-4">{footer}</div>}
    </div>
  );
}

export function PageHero({ eyebrow, title, lead, aside, className }) {
  return (
    <section className={cx("relative overflow-hidden border-b border-line bg-paper", className)}>
      <Contours className="pointer-events-none absolute -right-28 -top-24 h-[560px] w-[780px] text-brand/10" />
      <div className="container-page relative grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end lg:gap-16 lg:py-24">
        <div className="max-w-3xl">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-5 text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[0.99] text-ink">{title}</h1>
          {lead && <p className="mt-6 max-w-[56ch] text-base leading-7 text-ink/75 sm:text-lg sm:leading-8">{lead}</p>}
        </div>
        {aside && <Reveal className="lg:pb-2">{aside}</Reveal>}
      </div>
    </section>
  );
}

export function CtaBand({
  eyebrow = "Next step",
  title = "Let’s talk about your well.",
  lead = "Tell us where the property is and what you’re running into. We’ll help you work out what information is needed and what the sensible next step looks like.",
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <Contours className="pointer-events-none absolute -left-40 -top-40 h-[720px] w-[900px] text-brand-bright/15" />
      <div className="container-page relative grid gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center lg:gap-20 lg:py-24">
        <div>
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-[clamp(2.3rem,4.6vw,3.9rem)] leading-[1] text-paper">{title}</h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-paper/75">{lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button to="/contact">Request an Estimate</Button>
            <ArrowLink href={company.phoneHref} light>
              Call {company.phone}
            </ArrowLink>
          </div>
          <p className="mt-6 max-w-xl text-[0.8125rem] leading-6 text-paper/70">
            Helpful to include: the property location, what you’re noticing, and whether there’s an existing well or pump.
          </p>
        </div>
        <div className="border-t border-line/40 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.17em] text-paper/70">Prefer to call?</p>
          <a
            href={company.phoneHref}
            className="mt-3 block font-display text-[clamp(1.6rem,3vw,2.15rem)] leading-tight tracking-[-0.02em] text-paper underline decoration-paper/20 underline-offset-8 transition-colors hover:text-paper hover:decoration-brand"
          >
            {company.phone}
          </a>
          <p className="mt-3 text-sm text-paper/65">Toll-free {company.tollFree}</p>
          <a
            href={`mailto:${company.email}`}
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-paper/75 underline decoration-paper/20 underline-offset-4 transition-colors hover:text-paper"
          >
            <Mail size={15} /> {company.email}
          </a>
          <p className="mt-6 flex items-start gap-2 text-[0.8125rem] leading-6 text-paper/70">
            <Phone size={14} className="mt-1 shrink-0" />
            Turnerville, Georgia · {company.regionLong}
          </p>
        </div>
      </div>
    </section>
  );
}

export function FaqList({ items, className }) {
  return (
    <div className={cx("border-y border-line", className)}>
      {items.map((item, index) => (
        <details key={item.question} className="faq-item group border-b border-line last:border-b-0" open={index === 0}>
          <summary className="flex items-start justify-between gap-6 py-5">
            <h3 className="font-display text-[1.0625rem] leading-snug text-ink sm:text-xl">{item.question}</h3>
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-line text-ink/70">
              <Plus size={16} className="faq-icon" />
            </span>
          </summary>
          <p className="max-w-[62ch] pb-6 pr-10 text-[0.9375rem] leading-7 text-ink/70">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export { cx };
