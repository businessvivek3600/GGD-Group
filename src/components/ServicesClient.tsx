"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Service, SiteContent } from "@/lib/types";
import { SiteShell } from "./SiteShell";
import { ServiceIcon } from "./ServiceIcon";
import { QuoteModal } from "./QuoteModal";

export function ServicesClient({
  content,
  services,
}: {
  content: SiteContent;
  services: Service[];
}) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState("");

  const openQuote = (srv?: string) => {
    setQuoteService(srv || services[0]?.title || "Residential Construction");
    setQuoteOpen(true);
  };

  return (
    <SiteShell content={content} onOpenQuote={openQuote}>
      {/* Page Hero */}
      <section className="bg-[#141517] text-white blueprint-grid-dark border-b border-white/10 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1.5px] w-8 bg-[#C59D3F]" />
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#C59D3F]">
              GGD GROUP PTY LTD · Capabilities
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium max-w-3xl leading-[1.08]">
            Construction &amp; Building Services
          </h1>
          <p className="mt-5 text-white/70 max-w-2xl text-[15px] leading-relaxed">
            Every discipline we offer is delivered under disciplined site
            supervision, transparent cost management, and Australian building
            standards across South East Queensland.
          </p>
        </div>
      </section>

      {/* Quick-Jump Anchor Navigation */}
      <nav
        aria-label="Jump to service"
        className="sticky top-[72px] z-30 bg-[#EFECE5]/95 backdrop-blur-md border-b border-[#E6E0D3]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {services.map((srv, i) => (
            <a
              key={srv.id}
              href={`#${srv.slug}`}
              className="shrink-0 inline-flex items-center gap-1.5 bg-white hover:bg-[#141517] text-[#141517] hover:text-[#C59D3F] border border-[#E6E0D3] hover:border-[#141517] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              <span className="text-[#B48A2C]">0{i + 1}</span>
              <span>{srv.title}</span>
            </a>
          ))}
        </div>
      </nav>

      {/* Individual Service Sections */}
      <section className="divide-y divide-[#E6E0D3]">
        {services.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={service.id}
              id={service.slug}
              className="py-16 lg:py-24 bg-[#FCFBF8] scroll-mt-32"
            >
              <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative border border-[#E6E0D3] bg-[#141517] p-2">
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      loading="lazy"
                      className="w-full aspect-[16/10] object-cover"
                    />
                    <span className="absolute top-5 left-5 bg-[#141517]/90 text-[#C59D3F] text-xs font-semibold tracking-[0.2em] px-3 py-1.5">
                      0{index + 1}
                    </span>
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="inline-flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#141517] text-[#C59D3F] flex items-center justify-center">
                      <ServiceIcon name={service.icon} className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#5A5F66] font-semibold">
                      Service 0{index + 1}
                    </span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141517]">
                    {service.title}
                  </h2>

                  <p className="text-[15px] text-[#3A3F47] leading-relaxed">
                    {service.description}
                  </p>

                  {service.deliverables.length > 0 && (
                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2.5 bg-white border border-[#E6E0D3] px-3.5 py-2.5 text-xs text-[#2C3036] min-w-0"
                        >
                          <Check className="w-4 h-4 text-[#B48A2C] shrink-0 mt-0.5" />
                          <span className="leading-snug break-words">{item}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => openQuote(service.title)}
                      className="inline-flex items-center gap-2.5 bg-[#141517] hover:bg-[#C59D3F] text-white hover:text-[#141517] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                    >
                      Request Quote for {service.title}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        defaultService={quoteService}
        services={services.map((s) => s.title)}
      />
    </SiteShell>
  );
}
