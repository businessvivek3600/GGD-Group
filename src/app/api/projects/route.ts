import { NextRequest, NextResponse } from "next/server";
import { generateId, readDb, slugify, writeDb } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { Project, ProjectCategory } from "@/lib/types";

export async function GET(req: NextRequest) {
  const db = readDb();
  const category = req.nextUrl.searchParams.get("category");
  const featured = req.nextUrl.searchParams.get("featured");

  let projects = [...db.projects];
  if (category && category !== "All") {
    projects = projects.filter((p) => p.category === category);
  }
  if (featured === "1") {
    projects = projects.filter((p) => p.featured);
  }
  return NextResponse.json({ projects });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    if (!body.title || !body.category) {
      return NextResponse.json(
        { error: "Title and category are required." },
        { status: 400 }
      );
    }

    const db = readDb();
    const now = new Date().toISOString();
    const imageUrl = String(body.imageUrl || "/images/project-residential.jpg").trim();
    const gallery = Array.isArray(body.gallery) && body.gallery.length > 0
      ? body.gallery.map((g: unknown) => String(g).trim()).filter(Boolean)
      : [imageUrl];

    const project: Project = {
      id: generateId("prj"),
      slug: slugify(body.title),
      title: String(body.title).trim(),
      category: body.category as ProjectCategory,
      location: String(body.location || "Queensland, Australia").trim(),
      year: String(body.year || new Date().getFullYear()).trim(),
      summary: String(body.summary || "").trim(),
      description: String(body.description || "").trim(),
      scope: Array.isArray(body.scope)
        ? body.scope.map((s: unknown) => String(s).trim()).filter(Boolean)
        : [],
      featured: Boolean(body.featured),
      imageUrl,
      gallery,
      beforeImageUrl: body.beforeImageUrl ? String(body.beforeImageUrl).trim() : undefined,
      afterImageUrl: body.afterImageUrl ? String(body.afterImageUrl).trim() : undefined,
      createdAt: now,
      updatedAt: now,
    };

    db.projects.unshift(project);
    writeDb(db);
    return NextResponse.json({ project }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create project." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const db = readDb();
    const idx = db.projects.findIndex((p) => p.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    const updated: Project = {
      ...db.projects[idx],
      ...body,
      slug: body.title ? slugify(body.title) : db.projects[idx].slug,
      updatedAt: new Date().toISOString(),
    };
    db.projects[idx] = updated;
    writeDb(db);
    return NextResponse.json({ project: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update project." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Project id is required." }, { status: 400 });

  const db = readDb();
  const before = db.projects.length;
  db.projects = db.projects.filter((p) => p.id !== id);
  if (db.projects.length === before) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }
  writeDb(db);
  return NextResponse.json({ ok: true });
}
