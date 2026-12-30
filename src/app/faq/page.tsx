import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readDb } from "@/lib/db";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about GGD GROUP PTY LTD bricklaying, blockwork, quotations, service areas and materials in Queensland.",
};

export const dynamic = "force-dynamic";

export default function FaqPage() {
  const db = readDb();
  return (
    <SiteShell content={db.siteContent} transparentHero>
      <PageHeader
        eyebrow="Help & Guidance"
        title="Frequently Asked"
        accent="Questions."
        description="Straightforward answers on our bricklaying services, quoting process, materials and service coverage across South East Queensland."
      />
      <section className="py-20 bg-[#F3F1EC]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="rounded-3xl bg-white border border-[#D4CFC5] p-6 sm:p-10">
            <FaqAccordion />
          </div>
          <div className="mt-10 text-center space-y-4">
            <p className="text-sm text-[#6B6862]">
              Have a project-specific question? Reach out directly for a practical discussion.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-full bg-[#141517] hover:bg-[#D89A3C] text-white hover:text-[#141517] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              Request a Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
