"use client";

import { useState, useId } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface ContactFormProps {
  services: string[];
  defaultService?: string;
  variant?: "editorial" | "card";
}

export function ContactForm({
  services,
  defaultService = "",
  variant = "editorial",
}: ContactFormProps) {
  const uid = useId();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: defaultService || services[0] || "Residential Construction",
    message: "",
    website: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type: "contact" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to send your enquiry.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="py-10 px-6 bg-white border border-[#E6E0D3] text-center space-y-3"
      >
        <div className="w-12 h-12 mx-auto rounded-full bg-[#141517] text-[#B23A2B] flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h4 className="font-display text-2xl text-[#141517]">
          Enquiry Received
        </h4>
        <p className="text-sm text-[#5A5F66] max-w-sm mx-auto">
          Thank you for reaching out to GGD GROUP PTY LTD. A team member will
          respond to your enquiry shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm({
              name: "",
              phone: "",
              email: "",
              service: services[0] || "Residential Construction",
              message: "",
              website: "",
            });
          }}
          className="text-xs uppercase tracking-[0.18em] text-[#141517] underline underline-offset-4 hover:text-[#B23A2B] cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClass =
    variant === "editorial"
      ? "w-full bg-transparent border-b border-[#BDB6AA] focus:border-[#141517] py-2.5 text-sm text-[#141517] placeholder:text-[#8A8E94] outline-none transition-colors"
      : "w-full bg-white border border-[#E6E0D3] focus:border-[#141517] px-3.5 py-2.5 text-sm text-[#141517] placeholder:text-[#8A8E94] outline-none transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor={`${uid}-name`}
            className="block text-[10px] uppercase tracking-[0.22em] text-[#5A5F66] mb-1"
          >
            Full Name *
          </label>
          <input
            id={`${uid}-name`}
            required
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="John Smith"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor={`${uid}-phone`}
            className="block text-[10px] uppercase tracking-[0.22em] text-[#5A5F66] mb-1"
          >
            Phone Number *
          </label>
          <input
            id={`${uid}-phone`}
            required
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="04XX XXX XXX"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor={`${uid}-email`}
            className="block text-[10px] uppercase tracking-[0.22em] text-[#5A5F66] mb-1"
          >
            Email Address *
          </label>
          <input
            id={`${uid}-email`}
            required
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com.au"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor={`${uid}-service`}
            className="block text-[10px] uppercase tracking-[0.22em] text-[#5A5F66] mb-1"
          >
            Project Type *
          </label>
          <select
            id={`${uid}-service`}
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className={inputClass}
          >
            {services.map((srv) => (
              <option key={srv} value={srv} className="bg-white text-[#141517]">
                {srv}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`${uid}-message`}
          className="block text-[10px] uppercase tracking-[0.22em] text-[#5A5F66] mb-1"
        >
          Tell Us About Your Project *
        </label>
        <textarea
          id={`${uid}-message`}
          required
          minLength={10}
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Share your site location, scope, and timeline..."
          className={`${inputClass} resize-none`}
        />
      </div>

      {error && (
        <p
          role="alert"
          className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-3 bg-[#141517] hover:bg-[#B23A2B] text-white hover:text-[#141517] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-colors disabled:opacity-60 cursor-pointer"
      >
        {submitting ? "Sending..." : "Send Inquiry"}
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
