import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

interface EnquiryPayload {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  eventType?: unknown;
  eventDate?: unknown;
  dateUndecided?: unknown;
  guestCount?: unknown;
  venueSlug?: unknown;
  roomRequirement?: unknown;
  days?: unknown;
  message?: unknown;
  privacyAccepted?: unknown;
  marketingOptIn?: unknown;
  source?: unknown;
  idempotencyKey?: unknown;
  website?: unknown; // honeypot
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const ipHits = new Map<string, number[]>();
const idempotencyCache = new Map<string, { reference: string; createdAt: string }>();

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const list = (ipHits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (list.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, list);
    return false;
  }
  list.push(now);
  ipHits.set(ip, list);
  return true;
}

function normalizePhone(raw: string): string | null {
  const cleaned = raw.replace(/[\s\-().]/g, "");
  if (!cleaned) return null;

  // Handle +91 or 91 prefix for Indian numbers
  if (/^\+91[6-9]\d{9}$/.test(cleaned)) {
    return cleaned;
  }
  if (/^91[6-9]\d{9}$/.test(cleaned)) {
    return `+${cleaned}`;
  }
  if (/^0[6-9]\d{9}$/.test(cleaned)) {
    return `+91${cleaned.slice(1)}`;
  }
  if (/^[6-9]\d{9}$/.test(cleaned)) {
    return `+91${cleaned}`;
  }
  // General E.164 international phone (8 to 15 digits)
  if (/^\+[1-9]\d{7,14}$/.test(cleaned)) {
    return cleaned;
  }
  return null;
}

function getTodayInKolkata(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === "year")?.value || "2026";
  const m = parts.find((p) => p.type === "month")?.value || "01";
  const d = parts.find((p) => p.type === "day")?.value || "01";
  return `${y}-${m}-${d}`;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many enquiry attempts. Please wait a few minutes or call +91 99559 97964." },
      { status: 429 }
    );
  }

  let body: EnquiryPayload;
  try {
    body = (await req.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Honeypot bot check
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ error: "Unable to process enquiry." }, { status: 400 });
  }

  const fieldErrors: Record<string, string> = {};

  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (name.length < 2 || name.length > 120) {
    fieldErrors.name = "Please enter your full name (2–120 characters).";
  }

  const rawPhone = typeof body.phone === "string" ? body.phone.trim() : "";
  const normalizedPhone = normalizePhone(rawPhone);
  if (!normalizedPhone) {
    fieldErrors.phone =
      "Please enter a valid 10-digit Indian mobile number or international number with country code.";
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  const eventType = typeof body.eventType === "string" ? body.eventType.trim() : "";
  if (!eventType) {
    fieldErrors.eventType = "Please select an event type.";
  }

  const dateUndecided = body.dateUndecided === true;
  const eventDate = typeof body.eventDate === "string" ? body.eventDate.trim() : "";
  if (!dateUndecided) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
      fieldErrors.eventDate = "Please choose a proposed date or tick 'Date undecided'.";
    } else {
      const todayIST = getTodayInKolkata();
      if (eventDate < todayIST) {
        fieldErrors.eventDate = "Proposed event date cannot be in the past.";
      }
    }
  }

  let guestCount: number | null = null;
  if (body.guestCount !== undefined && body.guestCount !== "" && body.guestCount !== null) {
    const parsed = Number(body.guestCount);
    if (!Number.isInteger(parsed) || parsed <= 0 || parsed > 25000) {
      fieldErrors.guestCount = "Guest estimate must be a positive whole number.";
    } else {
      guestCount = parsed;
    }
  }

  let days: number | null = null;
  if (body.days !== undefined && body.days !== "" && body.days !== null) {
    const parsed = Number(body.days);
    if (!Number.isInteger(parsed) || parsed <= 0 || parsed > 30) {
      fieldErrors.days = "Number of days must be a positive whole number.";
    } else {
      days = parsed;
    }
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (message.length > 2000) {
    fieldErrors.message = "Message must be 2000 characters or fewer.";
  }

  if (body.privacyAccepted !== true) {
    fieldErrors.privacyAccepted = "Please acknowledge the privacy notice before submitting.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  const idempotencyKey =
    typeof body.idempotencyKey === "string" && body.idempotencyKey.trim().length > 0
      ? body.idempotencyKey.trim().slice(0, 80)
      : crypto.randomUUID();

  const existing = idempotencyCache.get(idempotencyKey);
  if (existing) {
    return NextResponse.json(
      { reference: existing.reference, status: "received" },
      { status: 201 }
    );
  }

  const now = new Date();
  const dateTag = getTodayInKolkata().replace(/-/g, "");
  const randCode = crypto.randomBytes(2).toString("hex").toUpperCase();
  const reference = `VF-${dateTag}-${randCode}`;

  const leadRecord = {
    id: crypto.randomUUID(),
    reference,
    created_at: now.toISOString(),
    normalized_phone: normalizedPhone,
    name,
    email: email || null,
    event_type: eventType,
    event_date: dateUndecided ? null : eventDate,
    date_undecided: dateUndecided,
    guest_count: guestCount,
    venue_slug: typeof body.venueSlug === "string" ? body.venueSlug.trim() || null : null,
    room_requirement:
      typeof body.roomRequirement === "string"
        ? body.roomRequirement.trim().slice(0, 120) || null
        : null,
    days,
    message: message || null,
    consent_version: "v1.0",
    marketing_opt_in: body.marketingOptIn === true,
    source: typeof body.source === "string" ? body.source.trim().slice(0, 120) : "web",
    status: "received",
    idempotency_key: idempotencyKey,
  };

  try {
    const dataDir = path.join(process.cwd(), ".data");
    await fs.mkdir(dataDir, { recursive: true });
    await fs.appendFile(
      path.join(dataDir, "enquiries.jsonl"),
      JSON.stringify(leadRecord) + "\n",
      "utf8"
    );
    idempotencyCache.set(idempotencyKey, {
      reference,
      createdAt: leadRecord.created_at,
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "We couldn't save your enquiry right now. Please try again or contact +91 99559 97964.",
      },
      { status: 503 }
    );
  }

  return NextResponse.json(
    { reference, status: "received" },
    { status: 201 }
  );
}
