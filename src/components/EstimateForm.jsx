import { useState } from "react";
import { company } from "../data/site.js";
import { Link } from "../lib/router.jsx";
import { Button } from "./Primitives.jsx";
import { ArrowUpRight } from "./Icons.jsx";

const serviceOptions = [
  "Water well for a new property",
  "Residential well system",
  "Commercial well system",
  "Pump sales or service",
  "Hydro-fracturing",
  "Geothermal vertical loop",
  "Trenching or excavating",
  "Well abandonment",
  "Not sure yet",
];

const contactMethods = ["Phone call", "Text message", "Email"];

export function EstimateForm() {
  const [status, setStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      "Estimate request — Davidson Well Drilling",
      "",
      `Name: ${data.get("name")}`,
      `Preferred contact: ${data.get("contactMethod")}`,
      `Phone: ${data.get("phone") || "Not provided"}`,
      `Email: ${data.get("email") || "Not provided"}`,
      `Property location: ${data.get("location")}`,
      `Service: ${data.get("service")}`,
      "",
      "Details:",
      data.get("details") || "No additional details provided.",
    ];
    const subject = encodeURIComponent("Website estimate request");
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${encodeURIComponent(lines.join("\n"))}`;
    setStatus(
      `Your email app should open with the request ready to send. If it doesn’t, call ${company.phone} and we’ll take the details by phone.`,
    );
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="grid gap-2 text-[0.8125rem] font-medium text-ink sm:col-span-1">
        Your name <span className="sr-only">(required)</span>
        <input className="field" type="text" name="name" autoComplete="name" placeholder="First and last name" required />
      </label>

      <label className="grid gap-2 text-[0.8125rem] font-medium text-ink">
        Preferred contact method
        <select className="field" name="contactMethod" defaultValue="Phone call" required>
          {contactMethods.map((method) => (
            <option key={method} value={method}>
              {method}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-[0.8125rem] font-medium text-ink">
        Phone <span className="font-normal text-ink/70">(optional)</span>
        <input className="field" type="tel" name="phone" autoComplete="tel" placeholder="(000) 000-0000" />
      </label>

      <label className="grid gap-2 text-[0.8125rem] font-medium text-ink">
        Email <span className="font-normal text-ink/70">(optional)</span>
        <input className="field" type="email" name="email" autoComplete="email" placeholder="you@example.com" />
      </label>

      <label className="grid gap-2 text-[0.8125rem] font-medium text-ink">
        Property location or ZIP code
        <input
          className="field"
          type="text"
          name="location"
          autoComplete="postal-code"
          placeholder="Town, county or ZIP"
          required
        />
      </label>

      <label className="grid gap-2 text-[0.8125rem] font-medium text-ink">
        Service needed
        <select className="field" name="service" defaultValue="" required>
          <option value="" disabled>
            Choose a service
          </option>
          {serviceOptions.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-[0.8125rem] font-medium text-ink sm:col-span-2">
        What’s happening on the property? <span className="font-normal text-ink/70">(optional)</span>
        <textarea
          className="field min-h-[7.5rem] resize-y py-3"
          name="details"
          placeholder="For example: the well is producing less water than it used to, or we’re building and need a new well."
        />
      </label>

      <div className="sm:col-span-2">
        <Button type="submit" className="w-full sm:w-auto">
          Prepare email request
          <ArrowUpRight size={16} />
        </Button>
        {status && (
          <p role="status" className="mt-4 max-w-lg rounded-md border border-brand/40 bg-brand/5 px-4 py-3 text-[0.8125rem] leading-6 text-ink">
            {status}
          </p>
        )}
        <p className="mt-4 max-w-lg text-[0.75rem] leading-6 text-ink/70">
          This form prepares an email in your own email app; it does not send or store anything on this website. Prefer to
          talk? Call{" "}
          <a href={company.phoneHref} className="font-medium text-ink/70 underline decoration-line underline-offset-4 hover:text-ink hover:decoration-brand">
            {company.phone}
          </a>
          . See our{" "}
          <Link to="/privacy" className="font-medium text-ink/70 underline decoration-line underline-offset-4 hover:text-ink hover:decoration-brand">
            privacy note
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
