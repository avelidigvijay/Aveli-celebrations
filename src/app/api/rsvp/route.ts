import { NextRequest, NextResponse } from "next/server";

interface RsvpPayload {
  name: string;
  attendees: number;
  attendance: "attending" | "declining";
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

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const attendance = body.attendance === "declining" ? "declining" : body.attendance === "attending" ? "attending" : null;
  const attendeesRaw = Number(body.attendees ?? 1);
  const attendees = Number.isFinite(attendeesRaw) ? Math.max(1, Math.min(25, Math.round(attendeesRaw))) : 1;
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 500) : "";

  if (!name || name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (!attendance) {
    return NextResponse.json(
      { error: "Please select whether you will be attending." },
      { status: 400 }
    );
  }

  const record = {
    name,
    attendees: attendance === "attending" ? attendees : 0,
    attendance,
    message,
    submittedAt: new Date().toISOString(),
  };

  const webhookUrl = process.env.RSVP_WEBHOOK_URL;
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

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
      const response = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/rsvps`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name: record.name,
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
