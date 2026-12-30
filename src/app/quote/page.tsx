import { Metadata } from "next";
import { readDb } from "@/lib/db";
import { MultiStepQuoteForm } from "@/components/MultiStepQuoteForm";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Submit your bricklaying, blockwork or masonry quotation enquiry to GGD GROUP PTY LTD in Park Ridge, Queensland.",
};

export const dynamic = "force-dynamic";

export default function QuotePage() {
  const db = readDb();
  const serviceTitles = db.services
    .filter((s) => s.active)
    .sort((a, b) => a.order - b.order)
    .map((s) => s.title);

  return (
    <SiteShell content={db.siteContent} transparentHero>
      <PageHeader
        eyebrow="Quotation Request"
        title="Request a"
        accent="Bricklaying Quote."
        description="Share your project location, required masonry service and drawings or site photos so we can prepare an accurate scope review."
        image="/images/ggd-bricklayer-craft.jpg"
      />
      <section className="py-16 lg:py-24 bg-[#F3F1EC]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="rounded-3xl bg-white border border-[#D4CFC5] p-6 sm:p-10 shadow-sm">
            <MultiStepQuoteForm services={serviceTitles} />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
