import { Metadata } from "next";
import { readDb } from "@/lib/db";
import { ProjectsClient } from "@/components/ProjectsClient";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore architectural brickwork, blockwork, feature wall and restoration showcase studies by GGD GROUP PTY LTD.",
};

export const dynamic = "force-dynamic";

export default function ProjectsPage() {
  const db = readDb();
  return <ProjectsClient content={db.siteContent} projects={db.projects} />;
}
