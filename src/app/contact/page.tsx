import { Metadata } from "next";
import { readDb } from "@/lib/db";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact GGD GROUP PTY LTD at 20 Mexicanus Dr, Park Ridge QLD 4125, Australia for bricklaying and masonry enquiries.",
};

export const dynamic = "force-dynamic";

export default function ContactPage() {
  const db = readDb();
  const serviceTitles = db.services
    .filter((s) => s.active)
    .sort((a, b) => a.order - b.order)
    .map((s) => s.title);
  return <ContactClient content={db.siteContent} services={serviceTitles} />;
}
