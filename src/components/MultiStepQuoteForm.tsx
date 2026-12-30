"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Upload,
  FileText,
  X,
  ShieldCheck,
} from "lucide-react";

interface MultiStepQuoteFormProps {
  defaultService?: string;
  services: string[];
  compact?: boolean;
  onSuccess?: (refNumber: string) => void;
}

const CUSTOMER_TYPES = [
  "Homeowner",
  "Builder",
  "Developer",
  "Contractor",
  "Other",
];

const PROJECT_TYPES = [
  "New Home Bricklaying",
  "Commercial Brickwork",
  "Brick Veneer",
  "Concrete Blockwork",
  "Boundary Wall / Piers",
  "Brick Retaining Wall",
  "Extension / Addition",
  "Repairs / Repointing",
  "Feature Wall",
];

export function MultiStepQuoteForm({
  defaultService,
  services,
  compact = false,
  onSuccess,
}: MultiStepQuoteFormProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [refNumber, setRefNumber] = useState("");
  const [uploadedNames, setUploadedNames] = useState<string[]>([]);

  const [form, setForm] = useState({
    name: "",
    companyName: "",
    email: "",
    phone: "",
    customerType: "Homeowner",
    projectType: PROJECT_TYPES[0],
    service: defaultService || services[0] || "Residential Bricklaying",
    propertyCategory: "Residential",
    constructionStage: "New Construction",
    location: "",
    suburb: "",
    postcode: "",
    estimatedArea: "",
    budgetRange: "To be discussed",
    timeline: "Flexible / To be confirmed",
    message: "",
    privacyConsent: false,
    website: "", // honeypot
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const valid = files.filter((f) => f.size <= 10 * 1024 * 1024).slice(0, 6);
    setUploadedNames((prev) =>
      [...prev, ...valid.map((f) => `${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)`)].slice(
        0,
        6
      )
    );
  };

  const removeFile = (idx: number) => {
    setUploadedNames((prev) => prev.filter((_, i) => i !== idx));
  };

  const canNextStep1 =
    form.name.trim().length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
    form.phone.trim().length >= 6;

  const canNextStep2 =
    form.suburb.trim().length >= 2 && form.message.trim().length >= 10;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.privacyConsent) {
      setError("Please confirm privacy consent before submitting your enquiry.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          type: "estimate",
          location: [form.location, form.suburb, form.postcode]
            .filter(Boolean)
            .join(", "),
          attachments: uploadedNames,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit your enquiry. Please check all fields.");
      } else {
        const ref = data.referenceNumber || "GGD-ENQUIRY";
        setRefNumber(ref);
        onSuccess?.(ref);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (refNumber) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-10 px-4 space-y-5"
      >
        <div className="w-16 h-16 rounded-full bg-[#D89A3C]/15 border border-[#D89A3C] text-[#D89A3C] mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#8F5E3F] font-semibold">
            Enquiry Received
          </p>
          <h3 className="font-display text-3xl font-semibold text-[#141517]">
            Thank You, {form.name.split(" ")[0]}.
          </h3>
          <p className="text-sm text-[#6B6862] max-w-md mx-auto leading-relaxed">
            Your bricklaying quotation enquiry has been saved for review by GGD GROUP PTY LTD.
            This is a quotation request only and does not constitute a binding price.
          </p>
        </div>
        <div className="inline-block rounded-xl bg-[#F3F1EC] border border-[#D4CFC5] px-6 py-3.5">
          <span className="block text-[10px] uppercase tracking-[0.2em] text-[#6B6862]">
            Reference Number
          </span>
          <span className="font-display text-xl font-bold tracking-[0.06em] text-[#141517]">
            {refNumber}
          </span>
        </div>
      </motion.div>
    );
  }

  const inputClass =
    "w-full rounded-xl bg-white border border-[#D4CFC5] focus:border-[#D89A3C] focus:ring-2 focus:ring-[#D89A3C]/20 px-4 py-3 text-sm text-[#141517] placeholder:text-[#9A968F] outline-none transition-all";
  const labelClass =
    "block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B4843] mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      {/* Step Indicator */}
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {[
          { n: 1, label: "Details" },
          { n: 2, label: "Project" },
          { n: 3, label: "Files" },
          { n: 4, label: "Review" },
        ].map((item) => {
          const active = step === item.n;
          const done = step > item.n;
          return (
            <button
              key={item.n}
              type="button"
              onClick={() => {
                if (item.n < step) setStep(item.n as 1 | 2 | 3 | 4);
              }}
              className="text-left group cursor-pointer"
            >
              <div
                className={`h-[3px] rounded-full mb-1.5 transition-colors ${
                  active
                    ? "bg-[#D89A3C]"
                    : done
                      ? "bg-[#141517]"
                      : "bg-[#D4CFC5]"
                }`}
              />
              <span
                className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                  active
                    ? "text-[#8F5E3F]"
                    : done
                      ? "text-[#141517]"
                      : "text-[#9A968F]"
                }`}
              >
                0{item.n} · {item.label}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.24 }}
            className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}
          >
            <div>
              <label className={labelClass}>Full Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Company Name (Optional)</label>
              <input
                type="text"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                placeholder="Builder or company"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Email Address *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@example.com.au"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Phone Number *</label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="04XX XXX XXX"
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Customer Type</label>
              <div className="flex flex-wrap gap-2">
                {CUSTOMER_TYPES.map((ct) => {
                  const selected = form.customerType === ct;
                  return (
                    <button
                      key={ct}
                      type="button"
                      onClick={() => setForm({ ...form, customerType: ct })}
                      className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#141517] text-white border-[#141517]"
                          : "bg-white text-[#4B4843] border-[#D4CFC5] hover:border-[#D89A3C]"
                      }`}
                    >
                      {ct}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.24 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div>
              <label className={labelClass}>Required Service</label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className={inputClass}
              >
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Project Type</label>
              <select
                value={form.projectType}
                onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                className={inputClass}
              >
                {PROJECT_TYPES.map((pt) => (
                  <option key={pt} value={pt}>
                    {pt}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Residential / Commercial</label>
              <select
                value={form.propertyCategory}
                onChange={(e) =>
                  setForm({ ...form, propertyCategory: e.target.value })
                }
                className={inputClass}
              >
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Build Stage</label>
              <select
                value={form.constructionStage}
                onChange={(e) =>
                  setForm({ ...form, constructionStage: e.target.value })
                }
                className={inputClass}
              >
                <option value="New Construction">New Construction</option>
                <option value="Existing Property">Existing Property</option>
                <option value="Extension / Addition">Extension / Addition</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Suburb *</label>
              <input
                type="text"
                required
                value={form.suburb}
                onChange={(e) => setForm({ ...form, suburb: e.target.value })}
                placeholder="e.g. Park Ridge"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Postcode</label>
              <input
                type="text"
                value={form.postcode}
                onChange={(e) => setForm({ ...form, postcode: e.target.value })}
                placeholder="e.g. 4125"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Estimated Brickwork Area (Optional)</label>
              <input
                type="text"
                value={form.estimatedArea}
                onChange={(e) => setForm({ ...form, estimatedArea: e.target.value })}
                placeholder="e.g. 120 m² or 25 linear metres"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Preferred Start Date (Optional)</label>
              <input
                type="text"
                value={form.timeline}
                onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                placeholder="e.g. Within 2–3 months"
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Project Description *</label>
              <textarea
                rows={3}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Briefly describe your brickwork scope, brick or block preference, site access, and whether drawings are ready."
                className={inputClass}
              />
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.24 }}
            className="space-y-4"
          >
            <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D4CFC5] hover:border-[#D89A3C] bg-[#F3F1EC]/60 px-6 py-10 text-center cursor-pointer transition-colors">
              <Upload className="w-7 h-7 text-[#8F5E3F] mb-3" />
              <p className="text-sm font-medium text-[#141517]">
                Attach project photos, drawings or PDF plans (Optional)
              </p>
              <p className="text-xs text-[#6B6862] mt-1">
                JPG, PNG, WEBP or PDF · Up to 10MB per file (max 6 files)
              </p>
              <input
                type="file"
                multiple
                accept=".jpg,.jpeg,.png,.webp,.pdf"
                onChange={handleFileSelect}
                className="sr-only"
              />
            </label>

            {uploadedNames.length > 0 && (
              <ul className="space-y-2">
                {uploadedNames.map((name, i) => (
                  <li
                    key={`${name}-${i}`}
                    className="flex items-center justify-between rounded-xl bg-white border border-[#D4CFC5] px-4 py-2.5 text-xs text-[#141517]"
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <FileText className="w-4 h-4 text-[#8F5E3F] shrink-0" />
                      <span className="truncate">{name}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFile(i)}
                      className="text-[#6B6862] hover:text-[#141517] cursor-pointer ml-2"
                      aria-label="Remove file"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <p className="text-[11.5px] text-[#6B6862] leading-relaxed">
              File names are recorded with your enquiry reference so we can request full-resolution plans during follow-up. No files are shared publicly.
            </p>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step-4"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.24 }}
            className="space-y-4"
          >
            <div className="rounded-2xl bg-[#F3F1EC] border border-[#D4CFC5] p-5 space-y-3 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#6B6862]">Contact</span>
                  <p className="font-medium text-[#141517]">{form.name} {form.companyName ? `(${form.companyName})` : ""}</p>
                  <p className="text-xs text-[#6B6862]">{form.email} · {form.phone}</p>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#6B6862]">Service &amp; Area</span>
                  <p className="font-medium text-[#141517]">{form.service}</p>
                  <p className="text-xs text-[#6B6862]">{form.propertyCategory} · {form.suburb} {form.postcode}</p>
                </div>
              </div>
              <div className="pt-3 border-t border-[#D4CFC5]">
                <span className="block text-[10px] uppercase tracking-[0.18em] text-[#6B6862] mb-1">Description</span>
                <p className="text-xs text-[#3C3A36] leading-relaxed">{form.message}</p>
              </div>
              {uploadedNames.length > 0 && (
                <div className="pt-3 border-t border-[#D4CFC5]">
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#6B6862] mb-1">
                    Attached References ({uploadedNames.length})
                  </span>
                  <p className="text-xs text-[#3C3A36]">{uploadedNames.join(", ")}</p>
                </div>
              )}
            </div>

            <label className="flex items-start gap-3 text-xs text-[#4B4843] cursor-pointer">
              <input
                type="checkbox"
                checked={form.privacyConsent}
                onChange={(e) =>
                  setForm({ ...form, privacyConsent: e.target.checked })
                }
                className="mt-0.5 accent-[#D89A3C] w-4 h-4 rounded"
              />
              <span>
                I consent to GGD GROUP PTY LTD storing my enquiry details solely to review and respond to this quotation request in accordance with the Privacy Policy.
              </span>
            </label>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <div className="rounded-xl bg-[#9E4B35]/10 border border-[#9E4B35]/30 px-4 py-3 text-xs text-[#7A3624]">
          {error}
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-2">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4CFC5] hover:border-[#141517] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#141517] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[11px] text-[#6B6862]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#8F5E3F]" />
            Non-binding enquiry
          </span>
        )}

        {step < 4 ? (
          <button
            type="button"
            disabled={
              (step === 1 && !canNextStep1) || (step === 2 && !canNextStep2)
            }
            onClick={() => {
              setError("");
              setStep((s) => (s + 1) as 1 | 2 | 3 | 4);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#141517] hover:bg-[#D89A3C] text-white hover:text-[#141517] disabled:opacity-40 disabled:pointer-events-none px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
          >
            Continue
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting || !form.privacyConsent}
            className="inline-flex items-center gap-2 rounded-full bg-[#D89A3C] hover:bg-[#E5AC4E] text-[#141517] disabled:opacity-45 disabled:pointer-events-none px-7 py-3 text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
          >
            {submitting ? "Submitting..." : "Submit Quote Request"}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </form>
  );
}
