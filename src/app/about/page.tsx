import type { Metadata } from "next";
import { readDb } from "@/lib/db";
import { AboutClient } from "@/components/AboutClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about GGD GROUP PTY LTD — our mission, vision, construction expertise, and unwavering commitment to quality and safety in Park Ridge QLD.",
};

export default function AboutPage() {
  const db = readDb();
  const activeServices = [...db.services]
    .filter((s) => s.active)
    .sort((a, b) => a.order - b.order);

  return <AboutClient content={db.siteContent} services={activeServices} />;
}
