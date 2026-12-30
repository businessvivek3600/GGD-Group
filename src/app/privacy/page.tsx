import { Metadata } from "next";
import { readDb } from "@/lib/db";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for GGD GROUP PTY LTD.",
};

export const dynamic = "force-dynamic";

export default function PrivacyPage() {
  const db = readDb();
  return (
    <SiteShell content={db.siteContent} transparentHero>
      <PageHeader
        eyebrow="Legal"
        title="Privacy"
        accent="Policy."
        description="How GGD GROUP PTY LTD handles personal and project enquiry information submitted through this website."
      />
      <section className="py-16 lg:py-24 bg-[#F3F1EC]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 prose prose-neutral">
          <div className="rounded-3xl bg-white border border-[#D4CFC5] p-8 sm:p-12 space-y-6 text-sm text-[#4B4843] leading-relaxed">
            <h2 className="font-display text-2xl font-medium text-[#141517]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a contact or quotation request, we may collect your name, company name, email address, phone number, project location, and project description solely to review and respond to your enquiry.
            </p>
            <h2 className="font-display text-2xl font-medium text-[#141517]">
              2. How We Use Information
            </h2>
            <p>
              Information is used exclusively for communication regarding your bricklaying or masonry enquiry, preparing quotations, and coordinating requested site assessments. We do not sell personal information to third parties.
            </p>
            <h2 className="font-display text-2xl font-medium text-[#141517]">
              3. Access &amp; Updates
            </h2>
            <p>
              To request access to, correction of, or deletion of enquiry details you have submitted, please contact GGD GROUP PTY LTD via our Contact page at 20 Mexicanus Dr, Park Ridge QLD 4125, Australia.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
