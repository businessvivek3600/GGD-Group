import { Metadata } from "next";
import { readDb } from "@/lib/db";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Website Terms and Conditions for GGD GROUP PTY LTD.",
};

export const dynamic = "force-dynamic";

export default function TermsPage() {
  const db = readDb();
  return (
    <SiteShell content={db.siteContent} transparentHero>
      <PageHeader
        eyebrow="Legal"
        title="Terms &"
        accent="Conditions."
        description="Terms governing the use of the GGD GROUP PTY LTD website and online quotation enquiries."
      />
      <section className="py-16 lg:py-24 bg-[#F3F1EC]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="rounded-3xl bg-white border border-[#D4CFC5] p-8 sm:p-12 space-y-6 text-sm text-[#4B4843] leading-relaxed">
            <h2 className="font-display text-2xl font-medium text-[#141517]">
              1. Informational Content
            </h2>
            <p>
              Website content is provided for general information about bricklaying, blockwork and masonry services offered by GGD GROUP PTY LTD. Illustrative architectural studies and material samples are provided for visual guidance only.
            </p>
            <h2 className="font-display text-2xl font-medium text-[#141517]">
              2. Quotations &amp; Scope
            </h2>
            <p>
              Submitting an online quotation request does not create a binding contract or fixed price. All pricing, schedules, material supply, engineering requirements and licensing obligations are confirmed exclusively inside written agreements issued by GGD GROUP PTY LTD.
            </p>
            <h2 className="font-display text-2xl font-medium text-[#141517]">
              3. Governing Law
            </h2>
            <p>
              These terms are governed by the laws of Queensland, Australia.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
