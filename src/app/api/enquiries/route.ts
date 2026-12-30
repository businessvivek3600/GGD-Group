import { NextRequest, NextResponse } from "next/server";
import { generateId, generateReferenceNumber, readDb, writeDb } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { Enquiry, EnquiryStatus, EnquiryType } from "@/lib/types";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = readDb();
  return NextResponse.json({ enquiries: db.enquiries });
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    const limit = checkRateLimit(`enquiry:${ip}`, 10, 60_000 * 10);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Honeypot anti-spam field
    if (body.website && String(body.website).trim() !== "") {
      return NextResponse.json({ ok: true, referenceNumber: "GGD-RECEIVED" }, { status: 200 });
    }

    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const service = String(body.service || "General Bricklaying Enquiry").trim();
    const message = String(body.message || "").trim();
    const type: EnquiryType = body.type === "estimate" ? "estimate" : "contact";

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }
    if (phone.length < 6 || phone.length > 30) {
      return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (message.length < 10 || message.length > 4000) {
      return NextResponse.json(
        { error: "Please share a brief description of your brickwork requirements (at least 10 characters)." },
        { status: 400 }
      );
    }

    const db = readDb();
    const now = new Date().toISOString();
    const referenceNumber = generateReferenceNumber();
    const attachments = Array.isArray(body.attachments)
      ? body.attachments.filter((item: unknown) => typeof item === "string").slice(0, 8)
      : undefined;

    const enquiry: Enquiry = {
      id: generateId("enq"),
      referenceNumber,
      type,
      name,
      companyName: body.companyName ? String(body.companyName).trim().slice(0, 120) : undefined,
      phone,
      email,
      customerType: body.customerType ? String(body.customerType).trim().slice(0, 60) : undefined,
      service,
      projectType: body.projectType ? String(body.projectType).trim().slice(0, 80) : undefined,
      propertyCategory: body.propertyCategory ? String(body.propertyCategory).trim().slice(0, 60) : undefined,
      constructionStage: body.constructionStage ? String(body.constructionStage).trim().slice(0, 80) : undefined,
      location: body.location ? String(body.location).trim().slice(0, 150) : undefined,
      suburb: body.suburb ? String(body.suburb).trim().slice(0, 80) : undefined,
      postcode: body.postcode ? String(body.postcode).trim().slice(0, 12) : undefined,
      estimatedArea: body.estimatedArea ? String(body.estimatedArea).trim().slice(0, 80) : undefined,
      budgetRange: body.budgetRange ? String(body.budgetRange).trim().slice(0, 80) : undefined,
      timeline: body.timeline ? String(body.timeline).trim().slice(0, 80) : undefined,
      attachments,
      privacyConsent: Boolean(body.privacyConsent ?? true),
      message,
      status: "new",
      createdAt: now,
      updatedAt: now,
    };

    db.enquiries.unshift(enquiry);
    writeDb(db);

    return NextResponse.json(
      { ok: true, id: enquiry.id, referenceNumber },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Failed to submit enquiry." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const db = readDb();
    const idx = db.enquiries.findIndex((e) => e.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    const validStatuses: EnquiryStatus[] = [
      "new",
      "contacted",
      "in_review",
      "quoted",
      "accepted",
      "declined",
      "completed",
      "closed",
    ];
    const nextStatus = validStatuses.includes(body.status)
      ? (body.status as EnquiryStatus)
      : db.enquiries[idx].status;

    db.enquiries[idx] = {
      ...db.enquiries[idx],
      status: nextStatus,
      notes: typeof body.notes === "string" ? body.notes : db.enquiries[idx].notes,
      updatedAt: new Date().toISOString(),
    };
    writeDb(db);
    return NextResponse.json({ enquiry: db.enquiries[idx] });
  } catch {
    return NextResponse.json({ error: "Failed to update enquiry." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Enquiry id is required." }, { status: 400 });

  const db = readDb();
  const before = db.enquiries.length;
  db.enquiries = db.enquiries.filter((e) => e.id !== id);
  if (db.enquiries.length === before) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }
  writeDb(db);
  return NextResponse.json({ ok: true });
}
