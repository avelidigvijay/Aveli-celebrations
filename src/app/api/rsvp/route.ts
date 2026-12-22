import { NextRequest, NextResponse } from "next/server";

interface RsvpPayload {
  name?: string;
  guestNames?: string[];
  attendees?: number;
  attendance?: "attending" | "declining";
  message?: string;
}

export async function POST(request: NextRequest) {
  let body: Partial<RsvpPayload>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please submit valid JSON." },
      { status: 400 }
    );
  }

  const attendance = body.attendance === "declining" ? "declining" : body.attendance === "attending" ? "attending" : null;
  const fallbackName = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 500) : "";

  if (!attendance) {
    return NextResponse.json(
      { error: "Please select whether you will be attending." },
      { status: 400 }
    );
  }

  let attendees = 0;
  let guestNames: string[] = [];

  if (attendance === "attending") {
    const rawCount =
      body.attendees ?? (Array.isArray(body.guestNames) ? body.guestNames.length : 1);
    const attendeesRaw = Number(rawCount);
    if (!Number.isFinite(attendeesRaw)) {
      return NextResponse.json(
        { error: "Please select a valid number of attendees." },
        { status: 400 }
      );
    }
    attendees = Math.max(1, Math.min(25, Math.round(attendeesRaw)));

    if (Array.isArray(body.guestNames)) {
      guestNames = body.guestNames
        .slice(0, attendees)
        .map((entry) => (typeof entry === "string" ? entry.trim().slice(0, 120) : ""));
    } else if (attendees === 1 && fallbackName) {
      guestNames = [fallbackName];
    }

    if (guestNames.length !== attendees || guestNames.some((entry) => entry.length < 2)) {
      return NextResponse.json(
        {
          error:
            attendees === 1
              ? "Please enter your full name."
              : `Please enter full names for all ${attendees} guests.`,
        },
        { status: 400 }
      );
    }
  } else {
    const senderName =
      fallbackName ||
      (Array.isArray(body.guestNames) && typeof body.guestNames[0] === "string"
        ? body.guestNames[0].trim().slice(0, 120)
        : "");

    if (!senderName || senderName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    attendees = 0;
    guestNames = [senderName];
  }

  const record = {
    name: guestNames[0],
    guestNames,
    attendees,
    attendance,
    message,
    submittedAt: new Date().toISOString(),
  };

  const webhookUrl = process.env.RSVP_WEBHOOK_URL;
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY;

  // Option A: Custom Webhook / Formspree / Google Apps Script
  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(record),
      });

      if (!response.ok) {
        return NextResponse.json(
          { error: "Could not save your RSVP right now. Please try again shortly." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "Thank you! Your RSVP has been recorded.",
      });
    } catch {
      return NextResponse.json(
        { error: "Network error while saving your RSVP. Please try again." },
        { status: 502 }
      );
    }
  }

  // Option B: Supabase PostgreSQL REST API
  if (supabaseUrl && supabaseKey) {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        apikey: supabaseKey,
        Prefer: "return=minimal",
      };
      // Pass Authorization bearer token for legacy JWT keys; opaque sb_ keys use apikey.
      if (supabaseKey.startsWith("eyJ")) {
        headers.Authorization = `Bearer ${supabaseKey}`;
      }

      const response = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/rsvps`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          name: record.name,
          guest_names: record.guestNames,
          attendees: record.attendees,
          attendance: record.attendance,
          message: record.message,
        }),
      });

      if (!response.ok) {
        return NextResponse.json(
          { error: "Could not store your RSVP in the database. Please try again." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "Thank you! Your RSVP has been recorded.",
      });
    } catch {
      return NextResponse.json(
        { error: "Database connection error while saving your RSVP." },
        { status: 502 }
      );
    }
  }

  // Honest unconfigured state — never fake a successful submission
  return NextResponse.json(
    {
      configured: false,
      error:
        "RSVP submissions are not yet connected to a live backend. Please configure RSVP_WEBHOOK_URL or Supabase credentials in your environment variables before accepting responses.",
    },
    { status: 503 }
  );
}
