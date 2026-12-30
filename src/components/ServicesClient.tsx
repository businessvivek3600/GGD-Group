"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Service, SiteContent } from "@/lib/types";
import { SiteShell } from "./SiteShell";
import { PageHeader } from "./PageHeader";

interface ServicesClientProps {
  content: SiteContent;
  services: Service[];
}

export function ServicesClient({ content, services }: ServicesClientProps) {
  return (
    <SiteShell content={content} transparentHero>
      <PageHeader
        eyebrow="What We Do"
        title="Bricklaying &"
        accent="Masonry Services."
        description="Specialist residential and commercial bricklaying, blocklaying, brick veneer, boundary walls, repointing and masonry repairs."
        image="/images/ggd-bricklayer-craft.jpg"
      />

      <section className="py-20 lg:py-28 bg-[#F3F1EC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv, idx) => (
            <Link
              key={srv.id}
              href={`/services/${srv.slug}`}
              className="group rounded-2xl overflow-hidden border border-[#D4CFC5] hover:border-[#D89A3C] bg-white transition-all flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141517]">
                <img
                  src={srv.imageUrl}
                  alt={srv.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[#141517]/75 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#E5AC4E]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#141517] group-hover:text-[#8F5E3F] transition-colors">
                    {srv.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#6B6862] leading-relaxed">
                    {srv.shortDescription}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#E5E0D7] flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#141517]">
                  <span>Explore Service</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D89A3C]" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
