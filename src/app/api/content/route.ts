import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const db = readDb();
  return NextResponse.json({ content: db.siteContent });
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const db = readDb();
    db.siteContent = {
      ...db.siteContent,
      ...body,
    };
    writeDb(db);
    return NextResponse.json({ content: db.siteContent });
  } catch {
    return NextResponse.json({ error: "Failed to update site content." }, { status: 500 });
  }
}
