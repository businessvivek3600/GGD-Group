import { readDb } from "@/lib/db";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const db = readDb();
  const activeServices = [...db.services]
    .filter((s) => s.active)
    .sort((a, b) => a.order - b.order);
  const publishedTestimonials = db.testimonials.filter((t) => t.published);

  return (
    <HomeClient
      content={db.siteContent}
      services={activeServices}
      projects={db.projects}
      testimonials={publishedTestimonials}
    />
  );
}
