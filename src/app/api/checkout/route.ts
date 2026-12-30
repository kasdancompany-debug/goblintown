import { NextResponse } from "next/server";
import { getLocation } from "@/config/locations";
import { integrations } from "@/config/integrations";
import { isOperating, site } from "@/config/site";
import { priceOrder, validateOrder, type TicketOrder } from "@/lib/booking/pricing";

/**
 * POST /api/checkout — ticket checkout.
 * Returns { status: "demo", priced } unless ALL of the following are true:
 *   - the site is in operating mode
 *   - the location's booking provider is "stripe"
 *   - STRIPE_SECRET_KEY is set AND PAYMENTS_AUTHORISED=true
 * In that case a Stripe Checkout Session is created from server-side prices and its URL returned.
 */
export async function POST(req: Request) {
  let order: TicketOrder;
  try {
    order = await req.json();
  } catch {
    return NextResponse.json({ status: "error", message: "Invalid order." }, { status: 400 });
  }
  const loc = getLocation(order.location);
  if (!loc) return NextResponse.json({ status: "error", message: "Unknown location." }, { status: 404 });
  const invalid = validateOrder(loc, order);
  if (invalid) return NextResponse.json({ status: "error", message: invalid }, { status: 422 });
  const priced = priceOrder(loc, order);

  const live = isOperating && loc.booking.provider === "stripe" && integrations.stripe.secretKey && integrations.stripe.paymentsAuthorised;
  if (!live) return NextResponse.json({ status: "demo", priced });

  const body = new URLSearchParams({
    mode: "payment",
    success_url: `${site.url}/tickets?checkout=success`,
    cancel_url: `${site.url}/tickets?checkout=cancelled`,
    "metadata[date]": order.date,
    "metadata[time]": order.time,
    "metadata[location]": loc.slug,
  });
  priced.lines.forEach((l, i) => {
    body.set(`line_items[${i}][quantity]`, String(l.quantity));
    body.set(`line_items[${i}][price_data][currency]`, loc.currency.toLowerCase());
    body.set(`line_items[${i}][price_data][unit_amount]`, String(Math.round(l.unit * 100)));
    body.set(`line_items[${i}][price_data][product_data][name]`, `${l.label} — ${order.date} ${order.time}`);
  });
  if (priced.tax > 0) {
    const i = priced.lines.length;
    body.set(`line_items[${i}][quantity]`, "1");
    body.set(`line_items[${i}][price_data][currency]`, loc.currency.toLowerCase());
    body.set(`line_items[${i}][price_data][unit_amount]`, String(Math.round(priced.tax * 100)));
    body.set(`line_items[${i}][price_data][product_data][name]`, priced.taxLabel ?? "Tax");
  }
  try {
    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: `Bearer ${integrations.stripe.secretKey}`, "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json?.error?.message ?? `Stripe ${res.status}`);
    return NextResponse.json({ status: "redirect", url: json.url });
  } catch (err) {
    console.error("[checkout]", err);
    return NextResponse.json({ status: "error", message: "Checkout is temporarily unavailable." }, { status: 502 });
  }
}
