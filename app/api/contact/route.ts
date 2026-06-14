import { NextResponse } from "next/server";

const requiredFields = ["name", "email", "matter", "message"];

export async function POST(request: Request) {
  const body = await request.json().catch(() => null) as Record<string, unknown> | null;

  if (!body) {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  for (const field of requiredFields) {
    if (!body[field] || String(body[field]).trim().length < 2) {
      return NextResponse.json({ ok: false, error: `${field} is required` }, { status: 400 });
    }
  }

  const email = String(body.email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Valid email is required" }, { status: 400 });
  }

  // Production handoff:
  // Connect this route to SendGrid, Resend, Mailchimp, HubSpot, or the firm's preferred CRM.
  // Use environment variables only; never hardcode provider credentials or recipient addresses.
  // Suggested env vars: METTI_CONTACT_TO, EMAIL_PROVIDER_API_KEY, CRM_WEBHOOK_URL.
  console.info("Metti Law Firm inquiry received", {
    name: body.name,
    email: body.email,
    matter: body.matter,
    contactMethod: body.contactMethod,
  });

  return NextResponse.json({ ok: true });
}
