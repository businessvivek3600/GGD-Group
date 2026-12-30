"use client";

import Link from "next/link";
import { MapPin, ExternalLink, Clock, Phone, Mail, ArrowRight } from "lucide-react";
import { SiteContent } from "@/lib/types";
import { SiteShell } from "./SiteShell";
import { PageHeader } from "./PageHeader";
import { MultiStepQuoteForm } from "./MultiStepQuoteForm";

interface ContactClientProps {
  content: SiteContent;
  services: string[];
}

export function ContactClient({ content, services }: ContactClientProps) {
  const hasPhone = Boolean(content.phoneDisplay && content.phoneHref);
  const mapsUrl =
    content.googleMapsUrl || "https://maps.app.goo.gl/quAjANc5wnw5mPnM8";

  return (
    <SiteShell content={content} transparentHero>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact"
        accent="GGD GROUP."
        description="Based in Park Ridge, Queensland. Send an enquiry online to discuss residential or commercial bricklaying and masonry."
      />

      <section className="py-20 bg-[#F3F1EC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#141517] text-white p-8 space-y-6">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#D89A3C] font-semibold">
                  Business Details
                </p>
                <h2 className="font-display text-2xl font-medium mt-1">
                  {content.legalName}
                </h2>
              </div>

              <div className="space-y-4 text-sm text-white/80">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D89A3C] shrink-0 mt-1" />
                  <div>
                    <p>{content.address}</p>
                    <p>
                      {content.suburbStatePostcode}, {content.country}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#D89A3C] shrink-0 mt-1" />
                  <p>{content.businessHours}</p>
                </div>
                {hasPhone && (
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#D89A3C] shrink-0" />
                    <a href={`tel:${content.phoneHref}`} className="hover:text-[#E5AC4E]">
                      {content.phoneDisplay}
                    </a>
                  </div>
                )}
                {content.email && (
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#D89A3C] shrink-0" />
                    <a href={`mailto:${content.email}`} className="hover:text-[#E5AC4E] break-all">
                      {content.email}
                    </a>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D89A3C] hover:bg-[#E5AC4E] text-[#141517] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] transition-colors"
                >
                  Get Directions <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-[#D89A3C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  Quote Page <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#D4CFC5] aspect-[16/10] bg-white">
              <iframe
                title="GGD GROUP PTY LTD Park Ridge Location"
                src={content.mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-[#D4CFC5] p-6 sm:p-10 shadow-sm">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#141517] mb-2">
                Send an Enquiry
              </h2>
              <p className="text-sm text-[#6B6862] mb-6">
                Complete the steps below and receive an instant reference number.
              </p>
              <MultiStepQuoteForm services={services} />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
