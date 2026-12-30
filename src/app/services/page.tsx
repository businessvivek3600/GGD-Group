import type { Metadata } from "next";
import { readDb } from "@/lib/db";
import { ServicesClient } from "@/components/ServicesClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential Construction, Commercial Construction, Building Construction, Renovation & Remodeling, Interior & Exterior Work, Civil Engineering, Architecture & Planning, and General Contracting.",
};

export default function ServicesPage() {
  const db = readDb();
  const activeServices = [...db.services]
    .filter((s) => s.active)
    .sort((a, b) => a.order - b.order);

  return <ServicesClient content={db.siteContent} services={activeServices} />;
}
