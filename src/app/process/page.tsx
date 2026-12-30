import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readDb } from "@/lib/db";
import { PROCESS_STEPS } from "@/lib/site-data";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "How GGD GROUP PTY LTD delivers bricklaying and masonry projects from initial consultation to final review and handover.",
};

export const dynamic = "force-dynamic";

export default function ProcessPage() {
  const db = readDb();
  return (
    <SiteShell content={db.siteContent} transparentHero>
      <PageHeader
        eyebrow="How We Work"
        title="From First Conversation to"
        accent="Final Brick."
        description="A clear, practical six-stage masonry workflow built around accurate alignment, honest scoping and clean handover."
        image="/images/ggd-bricklayer-craft.jpg"
      />
      <section className="py-20 lg:py-28 bg-[#F3F1EC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#D4CFC5]">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-8 border-r border-b border-[#D4CFC5] bg-[#F3F1EC] hover:bg-white transition-colors flex flex-col justify-between gap-8"
              >
                <div>
                  <span className="font-display text-4xl font-light text-[#8F5E3F] block mb-5">
                    {step.number}
                  </span>
                  <h2 className="font-display text-2xl font-medium text-[#141517]">
                    {step.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#6B6862] leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#8F5E3F] font-semibold">
                  {step.detail}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-full bg-[#141517] hover:bg-[#D89A3C] text-white hover:text-[#141517] px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              Start With Step 01 · Request a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
