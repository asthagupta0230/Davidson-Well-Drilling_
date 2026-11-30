import { useState } from "react";
import { CheckCircle2, Info, Paperclip } from "lucide-react";
import Button from "../common/Button.jsx";
import { companyInfo } from "../../data/navigation.js";

const initialValues = {
  fullName: "",
  email: "",
  phone: "",
  serviceRequired: "",
  projectLocation: "",
  projectType: "Residential",
  projectDescription: "",
  preferredContact: "Phone",
  attachmentName: "",
};

const labelClass =
  "block text-[9.5px] font-extrabold tracking-[0.16em] text-[#102A40]/65 uppercase";

const errorClass = "mt-1.5 text-[11px] font-semibold text-[#008FCB]";

function SectionHeader({ number, title, meta }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[#102A40]/10 bg-[#F2F8FC] px-4 py-3">
      <span className="inline-flex items-center gap-2.5 text-[9px] font-extrabold tracking-[0.18em] text-[#008FCB] uppercase">
        <span className="font-mono text-[9px] text-[#03AFF7]">{number}</span>
        {title}
      </span>
      <span className="hidden font-mono text-[8px] font-bold tracking-[0.12em] text-[#142B3D]/35 uppercase sm:block">
        {meta}
      </span>
    </div>
  );
}

export default function EstimateForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!values.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!values.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!values.phone.trim()) {
      nextErrors.phone = "Please enter a phone number.";
    } else if (values.phone.replace(/\D/g, "").length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!values.serviceRequired) {
      nextErrors.serviceRequired = "Please select a service.";
    }
    if (!values.projectLocation.trim()) {
      nextErrors.projectLocation =
        "Please enter your city, county, or state (NE Georgia / Upstate SC).";
    }
    if (!values.projectDescription.trim()) {
      nextErrors.projectDescription =
        "Please share a brief description of your project.";
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setValues((prev) => ({
      ...prev,
      attachmentName: file ? file.name : "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    // Structured payload ready for backend/API integration
    setTimeout(() => {
      setSubmitting(false);
      setSubmittedData({ ...values });
    }, 500);
  };

  if (submittedData) {
    return (
      <div className="overflow-hidden border border-[#03AFF7]/40 bg-white">
        <div className="flex items-center justify-between gap-3 border-b border-[#03AFF7]/30 bg-[#F2F8FC] px-5 py-3">
          <span className="text-[9px] font-extrabold tracking-[0.18em] text-[#008FCB] uppercase">
            Inquiry received
          </span>
          <span className="font-mono text-[9px] font-bold text-[#142B3D]/40 tabular-nums">
            01 / 01
          </span>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3 text-[#008FCB]">
            <CheckCircle2 size={24} aria-hidden="true" />
            <span className="text-[10px] font-extrabold tracking-[0.16em] uppercase">
              Estimate inquiry prepared
            </span>
          </div>

          <h3 className="mt-4 font-heading text-[clamp(1.5rem,3vw,2rem)] leading-tight font-extrabold tracking-[-0.04em] text-[#102A40]">
            Thank you, {submittedData.fullName}.
          </h3>

          <p className="mt-3 text-sm leading-[1.85] text-[#142B3D]/80">
            Your inquiry details for{" "}
            <strong className="font-bold text-[#102A40]">
              {submittedData.serviceRequired}
            </strong>{" "}
            in{" "}
            <strong className="font-bold text-[#102A40]">
              {submittedData.projectLocation}
            </strong>{" "}
            have been validated and recorded locally in this preview.
          </p>

          <div className="mt-5 flex items-start gap-2.5 border border-[#008FCB]/20 bg-[#F2F8FC] p-4 text-xs leading-relaxed text-[#142B3D]/80">
            <Info size={16} className="mt-0.5 shrink-0 text-[#008FCB]" aria-hidden="true" />
            <span>
              <strong className="text-[#102A40]">Integration notice:</strong> No
              live email or server endpoint is connected to this frontend build
              yet. To speak with Davidson Well Drilling, Inc. immediately,
              please call{" "}
              <a href={companyInfo.phoneHref} className="font-bold text-[#008FCB] underline">
                {companyInfo.phoneDisplay}
              </a>
              .
            </span>
          </div>

          <div className="mt-6">
            <Button
              type="button"
              variant="outline"
              showArrow={false}
              onClick={() => {
                setSubmittedData(null);
                setValues(initialValues);
              }}
            >
              Edit or Start Another Inquiry
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const inputClass =
    "mt-2 w-full rounded-[4px] border border-[#102A40]/15 bg-white px-3.5 py-3 text-sm text-[#102A40] transition-colors placeholder:text-[#102A40]/35 hover:border-[#102A40]/30 focus:border-[#03AFF7] focus:ring-2 focus:ring-[#03AFF7]/15 focus:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-[#102A40]/12 pb-4">
        <div>
          <span className="font-mono text-[9px] font-bold tracking-[0.18em] text-[#008FCB] uppercase">
            Form 01 · Project details
          </span>
          <h2 className="mt-1.5 font-heading text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-extrabold tracking-[-0.04em] text-[#102A40]">
            A few details to get started.
          </h2>
        </div>
        <span className="text-[9px] font-bold tracking-[0.12em] text-[#142B3D]/40 uppercase">
          * Required
        </span>
      </header>

      <fieldset className="border border-[#102A40]/12 bg-white">
        <legend className="sr-only">Your details</legend>
        <SectionHeader number="01" title="Your details" meta="How we reach you" />
        <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2 sm:p-5">
          <div>
            <label htmlFor="fullName" className={labelClass}>
              Full name *
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={values.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              className={inputClass}
            />
            {errors.fullName && <p className={errorClass}>{errors.fullName}</p>}
          </div>

          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone number *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={values.phone}
              onChange={handleChange}
              placeholder="(706) 555-0100"
              className={inputClass}
            />
            {errors.phone && <p className={errorClass}>{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              Email address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={values.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={inputClass}
            />
            {errors.email && <p className={errorClass}>{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="serviceRequired" className={labelClass}>
              Service required *
            </label>
            <select
              id="serviceRequired"
              name="serviceRequired"
              required
              value={values.serviceRequired}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select a service...</option>
              {companyInfo.coreServicesList.map((srv) => (
                <option key={srv} value={srv}>
                  {srv}
                </option>
              ))}
            </select>
            {errors.serviceRequired && (
              <p className={errorClass}>{errors.serviceRequired}</p>
            )}
          </div>
        </div>
      </fieldset>

      <fieldset className="border border-[#102A40]/12 bg-white">
        <legend className="sr-only">Site and scope</legend>
        <SectionHeader number="02" title="Site & scope" meta="Where the work happens" />
        <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2 sm:p-5">
          <div>
            <label htmlFor="projectLocation" className={labelClass}>
              Project location *
            </label>
            <input
              id="projectLocation"
              name="projectLocation"
              type="text"
              required
              value={values.projectLocation}
              onChange={handleChange}
              placeholder="City / County (NE Georgia or Upstate SC)"
              className={inputClass}
            />
            {errors.projectLocation && (
              <p className={errorClass}>{errors.projectLocation}</p>
            )}
          </div>

          <div>
            <label htmlFor="projectType" className={labelClass}>
              Project type
            </label>
            <select
              id="projectType"
              name="projectType"
              value={values.projectType}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="Residential">Residential Property</option>
              <option value="Commercial / Agricultural">
                Commercial / Agricultural
              </option>
              <option value="New Construction">New Construction</option>
              <option value="Existing Well / Pump Service">
                Existing Well / Pump Service
              </option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="projectDescription" className={labelClass}>
              Project description *
            </label>
            <textarea
              id="projectDescription"
              name="projectDescription"
              rows={4}
              required
              value={values.projectDescription}
              onChange={handleChange}
              placeholder="Tell us about your site, well, pump, or geothermal ground loop needs..."
              className={`${inputClass} resize-y leading-relaxed`}
            />
            {errors.projectDescription && (
              <p className={errorClass}>{errors.projectDescription}</p>
            )}
          </div>
        </div>
      </fieldset>

      <fieldset className="border border-[#102A40]/12 bg-white">
        <legend className="sr-only">Preferences</legend>
        <SectionHeader number="03" title="Preferences" meta="Optional details" />
        <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2 sm:p-5">
          <div>
            <span className={labelClass}>Preferred contact method</span>
            <div className="mt-2 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-[#102A40]/15 bg-[#102A40]/10">
              {["Phone", "Email"].map((method) => {
                const isSelected = values.preferredContact === method;
                return (
                  <label
                    key={method}
                    className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 text-xs font-bold transition-colors ${
                      isSelected
                        ? "bg-[#102A40] text-white"
                        : "bg-white text-[#102A40]/65 hover:bg-[#F2F8FC]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="preferredContact"
                      value={method}
                      checked={isSelected}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`size-1.5 rounded-full ${
                        isSelected ? "bg-[#03AFF7]" : "bg-[#102A40]/20"
                      }`}
                    />
                    {method}
                  </label>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="siteFile" className={labelClass}>
              Site plan / photo (optional)
            </label>
            <label
              htmlFor="siteFile"
              className="mt-2 flex min-h-11 cursor-pointer items-center gap-2 rounded-[4px] border border-dashed border-[#03AFF7]/50 bg-[#F2F8FC]/60 px-3.5 py-3 text-xs font-semibold text-[#008FCB] transition-colors hover:border-[#03AFF7] hover:bg-[#F2F8FC]"
            >
              <Paperclip size={14} aria-hidden="true" className="shrink-0" />
              <span className="truncate">
                {values.attachmentName || "Attach site image or PDF"}
              </span>
            </label>
            <input
              id="siteFile"
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileChange}
              className="sr-only"
            />
          </div>
        </div>
      </fieldset>

      <div className="flex flex-col gap-3 border-t border-[#102A40]/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[320px] text-[10px] leading-relaxed text-[#142B3D]/50">
          This preview build does not send to a live inbox yet — call the office
          for immediate scheduling.
        </p>
        <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? "Preparing Request..." : "Submit Estimate Request"}
        </Button>
      </div>
    </form>
  );
}
