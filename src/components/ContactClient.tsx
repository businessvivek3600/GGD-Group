"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  FileSpreadsheet,
} from "lucide-react";
import { Service, SiteContent } from "@/lib/types";
import { SiteShell } from "./SiteShell";
import { ContactForm } from "./ContactForm";
import { QuoteModal } from "./QuoteModal";

export function ContactClient({
  content,
  services,
}: {
  content: SiteContent;
  services: Service[];
}) {
  const [quoteOpen, setQuoteOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${content.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hello GGD GROUP PTY LTD, I would like to enquire about a construction project."
  )}`;

  return (
    <SiteShell content={content} onOpenQuote={() => setQuoteOpen(true)}>
      {/* Hero */}
      <section className="bg-[#141517] text-white blueprint-grid-dark border-b border-white/10 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1.5px] w-8 bg-[#C59D3F]" />
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#C59D3F]">
              Contact &amp; Enquiries
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium max-w-3xl leading-[1.08]">
            Let&apos;s Discuss Your Next Build
          </h1>
          <p className="mt-5 text-white/70 max-w-2xl text-[15px] leading-relaxed">
            Reach our Park Ridge office directly by phone, WhatsApp, or project
            enquiry form. Need a detailed scope assessment? Request a free
            project estimate anytime.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-16 lg:py-24 bg-[#FCFBF8] border-b border-[#E6E0D3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E6E0D3] p-7 space-y-5">
              <h2 className="font-display text-3xl font-medium text-[#141517]">
                Head Office Details
              </h2>
              <div className="space-y-4 text-sm text-[#3A3F47]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#B48A2C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#141517]">
                      {content.legalName}
                    </p>
                    <p>
                      {content.address}, {content.suburbStatePostcode},{" "}
                      {content.country}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#B48A2C] shrink-0" />
                  <a
                    href={`tel:${content.phoneHref}`}
                    className="hover:text-[#B48A2C] font-medium"
                  >
                    {content.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#B48A2C] shrink-0" />
                  <a
                    href={`mailto:${content.email}`}
                    className="hover:text-[#B48A2C] font-medium"
                  >
                    {content.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#B48A2C] shrink-0" />
                  <span>{content.businessHours}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#ECE8E0] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${content.phoneHref}`}
                  className="inline-flex items-center justify-center gap-2 bg-[#141517] hover:bg-[#C59D3F] text-white hover:text-[#141517] px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Click to Call
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#141517] text-[#141517] hover:bg-[#141517] hover:text-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-[#141517] text-white p-7 space-y-4">
              <FileSpreadsheet className="w-6 h-6 text-[#C59D3F]" />
              <h3 className="font-display text-2xl font-medium">
                Looking for a Detailed Cost Estimate?
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Submit your site location, target timeline, and build scope for
                a complimentary project estimate from GGD GROUP PTY LTD.
              </p>
              <button
                onClick={() => setQuoteOpen(true)}
                className="w-full bg-[#C59D3F] hover:bg-white text-[#141517] py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Open Free Estimate Form
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-[#E6E0D3] p-7 sm:p-10">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B48A2C] font-semibold">
              Direct Message
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141517] mt-1 mb-7">
              Send Us Your Project Enquiry
            </h2>
            <ContactForm
              services={services.map((s) => s.title)}
              variant="card"
            />
          </div>
        </div>
      </section>

      {/* Full-Width Google Maps Embed */}
      <section className="w-full h-[420px] bg-[#EFECE5]">
        <iframe
          title="GGD GROUP PTY LTD — 20 Mexicanus Dr, Park Ridge QLD 4125"
          src={content.mapEmbedUrl}
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        services={services.map((s) => s.title)}
      />
    </SiteShell>
  );
}
