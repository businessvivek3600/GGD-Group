import type { Metadata } from "next";
import { readDb } from "@/lib/db";
import { ProjectsClient } from "@/components/ProjectsClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects & Portfolio",
  description:
    "Explore completed residential, commercial, renovation, interior & exterior, and civil engineering construction projects by GGD GROUP PTY LTD.",
};

export default function ProjectsPage() {
  const db = readDb();
  const activeServices = [...db.services]
    .filter((s) => s.active)
    .sort((a, b) => a.order - b.order);

  return (
    <ProjectsClient
      content={db.siteContent}
      projects={db.projects}
      services={activeServices}
    />
  );
}
