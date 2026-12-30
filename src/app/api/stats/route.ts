import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readDb } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = readDb();
  const enquiries = db.enquiries;

  const byStatus = {
    new: enquiries.filter((e) => e.status === "new").length,
    in_review: enquiries.filter((e) => e.status === "in_review").length,
    quoted: enquiries.filter((e) => e.status === "quoted").length,
    closed: enquiries.filter((e) => e.status === "closed").length,
  };

  const byType = {
    contact: enquiries.filter((e) => e.type === "contact").length,
    estimate: enquiries.filter((e) => e.type === "estimate").length,
  };

  const serviceCounts = new Map<string, number>();
  for (const e of enquiries) {
    serviceCounts.set(e.service, (serviceCounts.get(e.service) || 0) + 1);
  }
  const byService = Array.from(serviceCounts.entries())
    .map(([service, count]) => ({ service, count }))
    .sort((a, b) => b.count - a.count);

  // Build 7-day trend
  const trend: { date: string; count: number }[] = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const count = enquiries.filter((e) => e.createdAt.slice(0, 10) === key).length;
    trend.push({ date: key.slice(5), count });
  }

  return NextResponse.json({
    totalEnquiries: enquiries.length,
    totalProjects: db.projects.length,
    activeServices: db.services.filter((s) => s.active).length,
    publishedTestimonials: db.testimonials.filter((t) => t.published).length,
    byStatus,
    byType,
    byService,
    trend,
  });
}
