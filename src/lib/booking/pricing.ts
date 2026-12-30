import type { Location } from "@/config/locations";

/** A ticket order as submitted by the booking UI. Prices are ALWAYS recomputed from config. */
export type TicketOrder = {
  location: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  tickets: Record<string, number>;
  upgrades: Record<string, number>;
};

export type PricedLine = { id: string; label: string; quantity: number; unit: number; amount: number };
export type PricedOrder = { lines: PricedLine[]; subtotal: number; tax: number; taxLabel: string | null; total: number; guests: number; paidGuests: number };

const round = (n: number) => Math.round(n * 100) / 100;

export function priceOrder(loc: Location, order: Pick<TicketOrder, "tickets" | "upgrades">): PricedOrder {
  const lines: PricedLine[] = [];
  let guests = 0, paidGuests = 0;
  for (const t of loc.tickets) {
    const q = Math.max(0, Math.min(20, Math.floor(order.tickets[t.id] ?? 0)));
    if (!q) continue;
    guests += q;
    if (t.price > 0) paidGuests += q;
    lines.push({ id: t.id, label: `${t.name} admission`, quantity: q, unit: t.price, amount: round(q * t.price) });
  }
  for (const u of loc.ticketUpgrades) {
    const q = Math.max(0, Math.min(20, Math.floor(order.upgrades[u.id] ?? 0)));
    if (!q) continue;
    const qty = u.per === "guest" ? q * paidGuests : q;
    lines.push({ id: u.id, label: u.name, quantity: qty, unit: u.price, amount: round(qty * u.price) });
  }
  const subtotal = round(lines.reduce((s, l) => s + l.amount, 0));
  const tax = loc.tax ? round(subtotal * loc.tax.rate) : 0;
  return { lines, subtotal, tax, taxLabel: loc.tax?.label ?? null, total: round(subtotal + tax), guests, paidGuests };
}

export function validateOrder(loc: Location, order: TicketOrder): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(order.date)) return "Please choose a date.";
  if (!loc.timeSlots.includes(order.time)) return "Please choose a time.";
  const priced = priceOrder(loc, order);
  if (priced.guests === 0) return "Please add at least one ticket.";
  if (priced.paidGuests === 0) return "Little Sprouts must be accompanied by a paying guest.";
  return null;
}
