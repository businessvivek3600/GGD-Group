import type { Metadata } from "next";
import { readDb } from "@/lib/db";
import { ContactClient } from "@/components/ContactClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact GGD GROUP PTY LTD at 20 Mexicanus Dr, Park Ridge QLD 4125, Australia. Request a free construction estimate, call us, or enquire via WhatsApp.",
};

export default function ContactPage() {
  const db = readDb();
  const activeServices = [...db.services]
    .filter((s) => s.active)
    .sort((a, b) => a.order - b.order);

  return <ContactClient content={db.siteContent} services={activeServices} />;
}
