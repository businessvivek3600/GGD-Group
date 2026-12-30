import type { MetadataRoute } from "next";
import { readDb } from "@/lib/db";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ggd-group.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const db = readDb();
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/projects",
    "/process",
    "/gallery",
    "/service-areas",
    "/faq",
    "/contact",
    "/quote",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceRoutes = db.services
    .filter((s) => s.active)
    .map((s) => ({
      url: `${SITE_URL}/services/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const projectRoutes = db.projects.map((p) => ({
    url: `${SITE_URL}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes];
}
