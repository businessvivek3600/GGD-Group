import { Metadata } from "next";
import { readDb } from "@/lib/db";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about GGD GROUP PTY LTD — bricklaying, blockwork and masonry specialists based in Park Ridge, Queensland.",
};

export const dynamic = "force-dynamic";

export default function AboutPage() {
  const db = readDb();
  return <AboutClient content={db.siteContent} />;
}
