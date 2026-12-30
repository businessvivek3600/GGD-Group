"use client";

import { useState, useEffect } from "react";
import { X, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
  defaultService?: string;
  services: string[];
}

function QuoteModalContent({
  onClose,
  defaultService,
  services,
}: {
  onClose: () => void;
  defaultService: string;
  services: string[];
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: defaultService || services[0] || "Residential Construction",
    location: "",
    budgetRange: "To be discussed",
    timeline: "Within 3–6 months",
    message: "",
    website: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type: "estimate" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit your estimate request.");
      } else {
        setSuccess(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-50 bg-[#141517]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FCFBF8] border border-[#E6E0D3] shadow-2xl my-auto max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#141517] text-white px-6 sm:px-8 py-6 border-b border-[#C59D3F]/40 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-[#C59D3F]">
              <span className="h-[1px] w-5 bg-[#C59D3F]" />
              Complimentary Project Assessment
            </div>
            <h3
              id="quote-modal-title"
              className="font-display text-3xl mt-1.5 font-medium"
            >
              Request a Free Estimate
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="p-1.5 text-white/70 hover:text-[#C59D3F] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {success ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#141517] text-[#C59D3F] flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="font-display text-3xl text-[#141517]">
                Estimate Request Received
              </h4>
              <p className="text-sm text-[#5A5F66] max-w-md mx-auto leading-relaxed">
                Thank you for contacting GGD GROUP PTY LTD. Our estimating and
                project management team will review your project scope and reach
                out promptly.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 inline-flex items-center gap-2 bg-[#141517] text-white hover:bg-[#C59D3F] hover:text-[#141517] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Return to Website
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Honeypot */}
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="qm-name"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="qm-name"
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full bg-white border border-[#E6E0D3] focus:border-[#141517] px-3.5 py-2.5 text-sm outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="qm-phone"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="qm-phone"
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="04XX XXX XXX"
                    className="w-full bg-white border border-[#E6E0D3] focus:border-[#141517] px-3.5 py-2.5 text-sm outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="qm-email"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="qm-email"
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full bg-white border border-[#E6E0D3] focus:border-[#141517] px-3.5 py-2.5 text-sm outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="qm-service"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1.5"
                  >
                    Service Required *
                  </label>
                  <select
                    id="qm-service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full bg-white border border-[#E6E0D3] focus:border-[#141517] px-3.5 py-2.5 text-sm outline-none transition-colors"
                  >
                    {services.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="qm-location"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1.5"
                  >
                    Site Location
                  </label>
                  <input
                    id="qm-location"
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g. Park Ridge QLD"
                    className="w-full bg-white border border-[#E6E0D3] focus:border-[#141517] px-3.5 py-2.5 text-sm outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="qm-budget"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1.5"
                  >
                    Estimated Scope
                  </label>
                  <select
                    id="qm-budget"
                    value={form.budgetRange}
                    onChange={(e) =>
                      setForm({ ...form, budgetRange: e.target.value })
                    }
                    className="w-full bg-white border border-[#E6E0D3] focus:border-[#141517] px-3.5 py-2.5 text-sm outline-none transition-colors"
                  >
                    <option>To be discussed</option>
                    <option>Under $100k</option>
                    <option>$100k – $350k</option>
                    <option>$350k – $750k</option>
                    <option>$750k – $1.5M</option>
                    <option>$1.5M+</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="qm-timeline"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1.5"
                  >
                    Target Start
                  </label>
                  <select
                    id="qm-timeline"
                    value={form.timeline}
                    onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                    className="w-full bg-white border border-[#E6E0D3] focus:border-[#141517] px-3.5 py-2.5 text-sm outline-none transition-colors"
                  >
                    <option>Immediate (1–2 months)</option>
                    <option>Within 3–6 months</option>
                    <option>6–12 months</option>
                    <option>Planning / Feasibility stage</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="qm-message"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1.5"
                >
                  Project Requirements *
                </label>
                <textarea
                  id="qm-message"
                  required
                  rows={4}
                  minLength={10}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Describe your build, renovation, civil works, or architectural requirements..."
                  className="w-full bg-white border border-[#E6E0D3] focus:border-[#141517] px-3.5 py-2.5 text-sm outline-none transition-colors resize-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm text-red-700 bg-red-50 border border-red-200 px-3.5 py-2"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <span className="inline-flex items-center gap-2 text-xs text-[#5A5F66]">
                  <ShieldCheck className="w-4 h-4 text-[#B48A2C]" />
                  Private &amp; obligation-free consultation
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 bg-[#C59D3F] hover:bg-[#141517] text-[#141517] hover:text-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? "Submitting..." : "Submit Estimate Request"}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function QuoteModal({
  open,
  onClose,
  defaultService = "",
  services,
}: QuoteModalProps) {
  if (!open) return null;
  return (
    <QuoteModalContent
      key={defaultService}
      onClose={onClose}
      defaultService={defaultService}
      services={services}
    />
  );
}
