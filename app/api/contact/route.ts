import { NextRequest, NextResponse } from "next/server";

// This route accepts the contact form submission. Wire it up to an email
// service (Resend, Nodemailer + SMTP, SendGrid, etc.) or a database
// (MongoDB / PostgreSQL) as needed — the validation and shape are ready.

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, message } = body ?? {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { ok: false, error: "Name, email, and message are all required." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // TODO: send an email notification and/or persist to a database here.
    console.log("New portfolio contact submission:", { name, email, message });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: "Unexpected server error." },
      { status: 500 }
    );
  }
}
