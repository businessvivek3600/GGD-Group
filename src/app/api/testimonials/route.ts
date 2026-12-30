import { NextRequest, NextResponse } from "next/server";
import { generateId, readDb, writeDb } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { Testimonial } from "@/lib/types";

export async function GET(req: NextRequest) {
  const db = readDb();
  const all = req.nextUrl.searchParams.get("all") === "1";
  const session = all ? await getAdminSession() : null;
  const items = db.testimonials.filter((t) => (session && all ? true : t.published));
  return NextResponse.json({ testimonials: items });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    if (!body.clientName || !body.quote) {
      return NextResponse.json(
        { error: "Client name and quote are required." },
        { status: 400 }
      );
    }

    const db = readDb();
    const item: Testimonial = {
      id: generateId("tst"),
      clientName: String(body.clientName).trim(),
      clientRole: String(body.clientRole || "").trim(),
      projectType: String(body.projectType || "Construction Project").trim(),
      quote: String(body.quote).trim(),
      published: body.published !== false,
      createdAt: new Date().toISOString(),
    };
    db.testimonials.unshift(item);
    writeDb(db);
    return NextResponse.json({ testimonial: item }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create testimonial." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const db = readDb();
    const idx = db.testimonials.findIndex((t) => t.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Testimonial not found." }, { status: 404 });
    }
    db.testimonials[idx] = { ...db.testimonials[idx], ...body };
    writeDb(db);
    return NextResponse.json({ testimonial: db.testimonials[idx] });
  } catch {
    return NextResponse.json({ error: "Failed to update testimonial." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Testimonial id is required." }, { status: 400 });

  const db = readDb();
  const before = db.testimonials.length;
  db.testimonials = db.testimonials.filter((t) => t.id !== id);
  if (db.testimonials.length === before) {
    return NextResponse.json({ error: "Testimonial not found." }, { status: 404 });
  }
  writeDb(db);
  return NextResponse.json({ ok: true });
}
