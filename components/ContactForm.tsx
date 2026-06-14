"use client";

import { useState } from "react";
import { site } from "@/data/site";

type Status = "idle" | "submitting" | "success" | "error";

const matterTypes = [
  "Corporate / commercial",
  "Investment / regulatory",
  "Employment & labour",
  "Tax / customs",
  "Dispute resolution",
  "Real estate / construction",
  "Banking / finance",
  "IP / technology / telecom",
  "Energy / mining / infrastructure",
  "NGO / not-for-profit",
  "Other",
];

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder = "",
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-[0.8125rem] font-semibold text-ink">
        {label}
        {required && <span className="ml-0.5 text-brass" aria-hidden="true">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="field-premium"
        autoComplete={type === "email" ? "email" : type === "tel" ? "tel" : "off"}
      />
    </div>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Unable to send inquiry");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError(
        "The form could not be sent at this time. Please contact the firm directly by email, phone, or WhatsApp."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        className="rounded-5xl border border-brass/25 bg-white p-10 text-center shadow-soft"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brass/10">
          <svg className="h-8 w-8 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-light text-ink">Inquiry received</h2>
        <p className="mt-3 text-sm leading-7 text-graphite/70">
          Thank you for reaching out to {site.name}. Your inquiry has been submitted. The
          firm will review your matter and respond to confirm the appropriate next step.
        </p>
        <p className="mt-2 text-xs text-graphite/45">
          Submitting this form does not create a lawyer-client relationship.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-brass hover:text-brass"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      className="rounded-5xl border border-ink-8 bg-white p-8 shadow-soft lg:p-10"
      onSubmit={onSubmit}
      noValidate
      aria-label="Legal consultation inquiry form"
    >
      <div className="mb-7">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="h-px w-6 bg-brass" />
          <p className="type-eyebrow text-brass">Confidential intake</p>
        </div>
        <h2 className="font-serif text-2xl font-light text-ink">Request a legal consultation</h2>
        <p className="mt-2 text-sm leading-7 text-graphite/65">
          Share a brief, non-confidential summary of your matter. The firm will confirm the
          appropriate next step before any detailed documents are reviewed.
        </p>
        <p className="mt-1.5 text-xs text-graphite/45">Fields marked * are required.</p>
      </div>

      {status === "error" && (
        <div
          className="mb-6 rounded-2xl bg-red-50 px-4 py-3.5 text-sm text-red-700 ring-1 ring-red-200"
          role="alert"
        >
          <strong className="font-semibold">Unable to send:</strong> {error}
        </div>
      )}

      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" name="name" required placeholder="Your name" />
          <Field label="Organization" name="organization" placeholder="Company or NGO (if applicable)" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Email address" name="email" type="email" required placeholder="your@email.com" />
          <Field label="Phone / WhatsApp" name="phone" type="tel" placeholder="+251 9XX XXX XXX" />
        </div>

        <div>
          <label htmlFor="matter" className="mb-1.5 block text-[0.8125rem] font-semibold text-ink">
            Type of legal matter<span className="ml-0.5 text-brass" aria-hidden="true">*</span>
          </label>
          <select id="matter" name="matter" required className="field-premium">
            <option value="">Select an area</option>
            {matterTypes.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div>
          <p className="mb-2 text-[0.8125rem] font-semibold text-ink">Preferred response method</p>
          <div className="grid grid-cols-3 gap-2">
            {["Email", "Phone", "WhatsApp"].map((method) => (
              <label
                key={method}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-ink-8 bg-ivory px-4 py-3 text-sm font-semibold text-graphite transition has-[:checked]:border-brass/40 has-[:checked]:bg-brass/5 has-[:checked]:text-brass"
              >
                <input type="radio" name="contactMethod" value={method} className="sr-only" defaultChecked={method === "Email"} />
                {method}
              </label>
            ))}
          </div>
        </div>

        <Field
          label="Is there a deadline or urgency?"
          name="deadline"
          placeholder="e.g. Filing required within 2 weeks, No immediate deadline"
        />

        <div>
          <label htmlFor="message" className="mb-1.5 block text-[0.8125rem] font-semibold text-ink">
            Brief description of your matter<span className="ml-0.5 text-brass" aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Provide a brief, general overview. Do not include highly sensitive or confidential details at this initial stage."
            className="field-premium resize-none"
          />
          <p className="mt-1.5 text-xs text-graphite/40">
            Do not include sensitive personal, financial, or legal documents in this initial inquiry.
          </p>
        </div>

        <label className="flex cursor-pointer items-start gap-3">
          <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 rounded accent-brass" />
          <span className="text-xs leading-6 text-graphite/60">
            I understand that submitting this form does not create a lawyer-client relationship,
            and that the firm will respond to discuss the appropriate next step. I consent to
            {site.name} contacting me regarding this inquiry.
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary mt-7 w-full text-sm disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Sending inquiry…
          </>
        ) : (
          <>
            Submit inquiry
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </>
        )}
      </button>

      <p className="mt-4 text-center text-[0.7rem] text-graphite/40">
        Submitting this form does not create a lawyer-client relationship. No legal advice is
        provided through this form.
      </p>
    </form>
  );
}
