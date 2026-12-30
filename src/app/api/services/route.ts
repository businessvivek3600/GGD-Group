import { NextRequest, NextResponse } from "next/server";
import { generateId, readDb, slugify, writeDb } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { Service } from "@/lib/types";

export async function GET(req: NextRequest) {
  const db = readDb();
  const includeInactive = req.nextUrl.searchParams.get("all") === "1";
  const session = includeInactive ? await getAdminSession() : null;
  const list = [...db.services]
    .sort((a, b) => a.order - b.order)
    .filter((s) => (session && includeInactive ? true : s.active));
  return NextResponse.json({ services: list });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    if (!body.title) {
      return NextResponse.json({ error: "Service title is required." }, { status: 400 });
    }
    const db = readDb();
    const newService: Service = {
      id: generateId("srv"),
      slug: slugify(body.title),
      title: String(body.title).trim(),
      shortDescription: String(body.shortDescription || "").trim(),
      description: String(body.description || "").trim(),
      deliverables: Array.isArray(body.deliverables)
        ? body.deliverables.map((d: unknown) => String(d).trim()).filter(Boolean)
        : [],
      icon: String(body.icon || "Building2"),
      imageUrl: String(body.imageUrl || "/images/project-building.jpg"),
      order: typeof body.order === "number" ? body.order : db.services.length + 1,
      active: body.active !== false,
    };
    db.services.push(newService);
    writeDb(db);
    return NextResponse.json({ service: newService }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create service." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const db = readDb();
    const idx = db.services.findIndex((s) => s.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Service not found." }, { status: 404 });
    }
    db.services[idx] = {
      ...db.services[idx],
      ...body,
      slug: body.title ? slugify(body.title) : db.services[idx].slug,
    };
    writeDb(db);
    return NextResponse.json({ service: db.services[idx] });
  } catch {
    return NextResponse.json({ error: "Failed to update service." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Service id is required." }, { status: 400 });

  const db = readDb();
  const before = db.services.length;
  db.services = db.services.filter((s) => s.id !== id);
  if (db.services.length === before) {
    return NextResponse.json({ error: "Service not found." }, { status: 404 });
  }
  writeDb(db);
  return NextResponse.json({ ok: true });
}
