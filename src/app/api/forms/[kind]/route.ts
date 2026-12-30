import { NextResponse } from "next/server";
import { integrations, isFormKind } from "@/config/integrations";

/**
 * POST /api/forms/:kind — single endpoint for every enquiry form.
 * - If a webhook is configured for this form kind, the payload is forwarded and we return "sent".
 * - Otherwise we return "demo" so the UI can honestly say nothing was submitted.
 */

const required: Record<string, string[]> = {
  newsletter: ["email", "consent"],
  birthday: ["parentName", "email", "preferredDate", "children"],
  contact: ["name", "email", "category", "message"],
  groups: ["name", "email", "organisation", "groupSize"],
  careers: ["name", "email", "interest"],
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request, ctx: { params: Promise<{ kind: string }> }) {
  const { kind } = await ctx.params;
  if (!isFormKind(kind)) return NextResponse.json({ status: "error", message: "Unknown form." }, { status: 404 });

  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ status: "error", message: "Invalid request." }, { status: 400 });
  }

  // honeypot
  if (typeof data.website === "string" && data.website.length > 0) return NextResponse.json({ status: "sent" });

  const missing = (required[kind] ?? []).filter((k) => data[k] === undefined || data[k] === "" || data[k] === false);
  if (missing.length) return NextResponse.json({ status: "error", message: "Please complete the required fields.", fields: missing }, { status: 422 });
  if (typeof data.email === "string" && !EMAIL.test(data.email)) {
    return NextResponse.json({ status: "error", message: "Please enter a valid email address.", fields: ["email"] }, { status: 422 });
  }
  const tooLong = Object.values(data).some((v) => typeof v === "string" && v.length > 5000);
  if (tooLong) return NextResponse.json({ status: "error", message: "One of the fields is too long." }, { status: 422 });

  const webhook = integrations.forms[kind];
  if (!webhook) return NextResponse.json({ status: "demo" });

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ form: kind, submittedAt: new Date().toISOString(), ...data, website: undefined }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return NextResponse.json({ status: "sent" });
  } catch (err) {
    console.error(`[forms:${kind}]`, err);
    return NextResponse.json({ status: "error", message: "We couldn't deliver your message just now. Please try again shortly." }, { status: 502 });
  }
}
