"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { MultiStepQuoteForm } from "./MultiStepQuoteForm";

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
  defaultService?: string;
  services: string[];
}

export function QuoteModal({
  open,
  onClose,
  defaultService,
  services,
}: QuoteModalProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-heading"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#141517]/82 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl bg-[#F3F1EC] border border-[#D4CFC5] shadow-2xl overflow-hidden my-auto max-h-[92vh] overflow-y-auto"
      >
        <div className="bg-[#141517] text-white px-6 sm:px-8 py-5 flex items-start justify-between gap-4 border-b border-white/10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#D89A3C] font-semibold">
              GGD GROUP PTY LTD
            </p>
            <h2
              id="quote-modal-heading"
              className="font-display text-2xl sm:text-3xl font-medium mt-1"
            >
              Request a Bricklaying Quote
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D89A3C] hover:text-[#141517] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 sm:p-8">
          <MultiStepQuoteForm
            defaultService={defaultService}
            services={services}
            compact
          />
        </div>
      </div>
    </div>
  );
}
