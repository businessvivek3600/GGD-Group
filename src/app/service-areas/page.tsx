import { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, ExternalLink } from "lucide-react";
import { readDb } from "@/lib/db";
import { SERVICE_AREAS } from "@/lib/site-data";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Service Areas — Park Ridge, Logan & Greater Brisbane",
  description:
    "GGD GROUP PTY LTD is based in Park Ridge QLD 4125 and welcomes bricklaying and blockwork enquiries across Logan, Brisbane, Browns Plains, Greenbank, Jimboomba and Springfield.",
};

export const dynamic = "force-dynamic";

export default function ServiceAreasPage() {
  const db = readDb();
  const mapsUrl =
    db.siteContent.googleMapsUrl || "https://maps.app.goo.gl/quAjANc5wnw5mPnM8";

  return (
    <SiteShell content={db.siteContent} transparentHero>
      <PageHeader
        eyebrow="Service Areas"
        title="Local Craftsmanship."
        accent="Australian Standards."
        description="Based at 20 Mexicanus Dr, Park Ridge QLD 4125, supporting residential and commercial masonry enquiries across South East Queensland."
      />
      <section className="py-20 lg:py-24 bg-[#F3F1EC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_AREAS.map((area) => (
              <div
                key={area.slug}
                className="rounded-2xl bg-white border border-[#D4CFC5] p-7 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8F5E3F]">
                      <MapPin className="w-3.5 h-3.5 text-[#D89A3C]" />
                      {area.region}
                    </span>
                    {area.postcode && (
                      <span className="text-[11px] text-[#6B6862]">
                        {area.postcode}
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-2xl font-medium text-[#141517]">
                    {area.name}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#6B6862] leading-relaxed">
                    {area.summary}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E5E0D7] flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#4B4843]">{area.localFocus}</span>
                  <Link
                    href="/quote"
                    className="font-semibold text-[#141517] hover:text-[#8F5E3F] shrink-0 inline-flex items-center gap-1"
                  >
                    Enquire <ArrowRight className="w-3.5 h-3.5 text-[#D89A3C]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#D4CFC5] bg-white">
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E0D7]">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#8F5E3F] font-semibold">
                  Operational Base
                </p>
                <p className="font-display text-xl font-medium text-[#141517]">
                  20 Mexicanus Dr, Park Ridge QLD 4125, Australia
                </p>
              </div>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#141517] hover:bg-[#D89A3C] text-white hover:text-[#141517] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
              >
                Get Directions <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="aspect-[21/9] w-full">
              <iframe
                title="GGD GROUP PTY LTD map"
                src={db.siteContent.mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
