"use client";

/**
 * Ticket booking flow (demonstration-capable). Steps: date → time → guests → upgrades → checkout.
 * Prices are previewed with the same pricing engine the server uses, and re-validated server-side.
 * No card details are ever collected on this site — live payments hand off to Stripe Checkout
 * (or an external booking system) once explicitly configured and authorised.
 */
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Loader2, Minus, Plus } from "lucide-react";
import { defaultLocation, formatMoney, type Location } from "@/config/locations";
import { isPreOpening } from "@/config/site";
import { priceOrder } from "@/lib/booking/pricing";
import { Corners, DemoNotice } from "@/components/ui/Ornament";

const STEPS = ["Date", "Time", "Adventurers", "Upgrades", "Checkout"] as const;
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function Calendar({ value, onChange }: { value: string | null; onChange: (d: string) => void }) {
  const today = new Date(new Date().toDateString());
  const [month, setMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const days = useMemo(() => {
    const first = new Date(month);
    const start = (first.getDay() + 6) % 7; // Monday first
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [...Array(start).fill(null), ...Array.from({ length: count }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))];
  }, [month]);
  const canPrev = month > new Date(today.getFullYear(), today.getMonth(), 1);
  const label = month.toLocaleDateString("en-CA", { month: "long", year: "numeric" });
  return (
    <div>
      <div className="flex items-center justify-between">
        <button type="button" className="p-2 text-gold disabled:opacity-30" disabled={!canPrev} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} aria-label="Previous month">
          <ChevronLeft />
        </button>
        <p className="title text-xl text-parchment" aria-live="polite">
          {label}
        </p>
        <button type="button" className="p-2 text-gold" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} aria-label="Next month">
          <ChevronRight />
        </button>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1 text-center" role="grid" aria-label={`Dates in ${label}`}>
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
          <div key={d} className="py-2 font-[family-name:var(--font-title)] text-[0.65rem] tracking-[0.2em] text-gold/70" role="columnheader">
            {d}
          </div>
        ))}
        {days.map((d, i) => {
          if (!d) return <div key={`e${i}`} />;
          const key = iso(d);
          const past = d < today;
          const sel = value === key;
          return (
            <button
              key={key}
              type="button"
              disabled={past}
              onClick={() => onChange(key)}
              aria-pressed={sel}
              aria-label={d.toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric" })}
              className={`aspect-square text-lg transition-colors disabled:cursor-not-allowed disabled:opacity-25 ${
                sel ? "bg-gold font-semibold text-midnight" : "border border-gold/10 text-parchment/85 hover:border-candle hover:text-candle"
              }`}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Counter({ value, onChange, label, max = 20 }: { value: number; onChange: (n: number) => void; label: string; max?: number }) {
  return (
    <div className="flex items-center gap-3">
      <button type="button" onClick={() => onChange(Math.max(0, value - 1))} disabled={value === 0} className="flex h-10 w-10 items-center justify-center border border-gold/40 text-gold disabled:opacity-30" aria-label={`Remove one ${label}`}>
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-8 text-center font-[family-name:var(--font-display)] text-2xl" aria-live="polite" aria-label={`${value} ${label}`}>
        {value}
      </span>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} className="flex h-10 w-10 items-center justify-center border border-gold/40 text-gold disabled:opacity-30" aria-label={`Add one ${label}`}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

type Result = { status: "idle" } | { status: "loading" } | { status: "demo" } | { status: "error"; message: string };

export function TicketBooking({ location = defaultLocation }: { location?: Location }) {
  const [step, setStep] = useState(0);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [tickets, setTickets] = useState<Record<string, number>>({});
  const [upgrades, setUpgrades] = useState<Record<string, number>>({});
  const [result, setResult] = useState<Result>({ status: "idle" });
  const priced = priceOrder(location, { tickets, upgrades });

  const canNext = [Boolean(date), Boolean(time), priced.paidGuests > 0, true, false][step];
  const dateLabel = date ? new Date(`${date}T12:00:00`).toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : "—";

  async function checkout() {
    setResult({ status: "loading" });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location: location.slug, date, time, tickets, upgrades }),
      });
      const json = await res.json();
      if (json.status === "redirect" && json.url) {
        window.location.assign(json.url);
        return;
      }
      if (json.status === "demo") return setResult({ status: "demo" });
      setResult({ status: "error", message: json.message ?? "Something went wrong." });
    } catch {
      setResult({ status: "error", message: "We couldn't reach the server. Please try again." });
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
      <div>
        {/* progress */}
        <ol className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Booking progress">
          {STEPS.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                onClick={() => i < step && setStep(i)}
                disabled={i > step}
                aria-current={i === step ? "step" : undefined}
                className={`flex items-center gap-2 font-[family-name:var(--font-title)] text-[0.7rem] tracking-[0.2em] uppercase ${i === step ? "text-candle" : i < step ? "text-parchment/80 hover:text-candle" : "text-parchment/30"}`}
              >
                <span className={`flex h-7 w-7 items-center justify-center border ${i <= step ? "border-candle" : "border-parchment/20"}`}>{["I", "II", "III", "IV", "V"][i]}</span>
                {s}
              </button>
            </li>
          ))}
        </ol>

        <div className="frame surface-stone relative mt-8 min-h-[440px] p-6 sm:p-9">
          <Corners />
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.35 }}>
              {step === 0 && (
                <>
                  <h2 className="title text-3xl text-parchment">When will you visit?</h2>
                  <p className="mt-1 text-parchment/60">{isPreOpening ? "Preview calendar — real availability will appear once tickets go on sale." : "Choose a date for your adventure."}</p>
                  <div className="mt-6 max-w-md">
                    <Calendar value={date} onChange={setDate} />
                  </div>
                </>
              )}
              {step === 1 && (
                <>
                  <h2 className="title text-3xl text-parchment">Choose your entry time</h2>
                  <p className="mt-1 text-parchment/60">{dateLabel} · Timed entry keeps the kingdom uncrowded.</p>
                  <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4" role="radiogroup" aria-label="Entry time">
                    {location.timeSlots.map((t) => {
                      const [h, m] = t.split(":").map(Number);
                      const label = new Date(2000, 0, 1, h, m).toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit" });
                      return (
                        <button
                          key={t}
                          type="button"
                          role="radio"
                          aria-checked={time === t}
                          onClick={() => setTime(t)}
                          className={`border py-4 text-lg transition-colors ${time === t ? "border-candle bg-candle/15 text-candle" : "border-gold/20 text-parchment/80 hover:border-candle"}`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                  {isPreOpening && <p className="mt-6 text-sm italic text-parchment/50">Sample time slots only. Operating hours have not been announced.</p>}
                </>
              )}
              {step === 2 && (
                <>
                  <h2 className="title text-3xl text-parchment">Who is entering the kingdom?</h2>
                  <ul className="mt-8 divide-y divide-gold/15">
                    {location.tickets.map((t) => (
                      <li key={t.id} className="flex flex-wrap items-center justify-between gap-4 py-5">
                        <div>
                          <p className="title text-xl text-parchment">
                            {t.name} <span className="ml-2 text-base text-candle">{t.price === 0 ? "Free" : formatMoney(t.price)}</span>
                          </p>
                          <p className="text-[0.98rem] text-parchment/60">{t.description}</p>
                        </div>
                        <Counter label={t.name} value={tickets[t.id] ?? 0} onChange={(n) => setTickets({ ...tickets, [t.id]: n })} />
                      </li>
                    ))}
                  </ul>
                  {priced.guests > 0 && priced.paidGuests === 0 && <p className="field-error mt-2">Little Sprouts must be accompanied by a paying guest.</p>}
                </>
              )}
              {step === 3 && (
                <>
                  <h2 className="title text-3xl text-parchment">Enchant your visit</h2>
                  <p className="mt-1 text-parchment/60">Optional upgrades (proposed).</p>
                  <ul className="mt-8 divide-y divide-gold/15">
                    {location.ticketUpgrades.map((u) => (
                      <li key={u.id} className="flex flex-wrap items-center justify-between gap-4 py-5">
                        <div>
                          <p className="title text-xl text-parchment">
                            {u.name} <span className="ml-2 text-base text-candle">{formatMoney(u.price)}</span>
                          </p>
                          <p className="text-[0.98rem] text-parchment/60">{u.description}</p>
                        </div>
                        <Counter label={u.name} value={upgrades[u.id] ?? 0} onChange={(n) => setUpgrades({ ...upgrades, [u.id]: n })} max={priced.guests || 1} />
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {step === 4 && (
                <>
                  <h2 className="title text-3xl text-parchment">Review & checkout</h2>
                  {result.status === "demo" ? (
                    <div role="status" className="mt-8 border border-candle/50 bg-candle/[0.08] p-6">
                      <p className="eyebrow !text-candle">Demonstration complete</p>
                      <p className="title mt-2 text-2xl">No order was placed</p>
                      <p className="mt-3 text-parchment/80">
                        This was a preview of the Goblintown booking experience. <strong>No tickets were reserved and no payment was taken.</strong>{" "}
                        {isPreOpening ? "Join the Adventurer's Guild to hear the moment real tickets go on sale." : "Live booking will be enabled shortly."}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-4">
                        <a href="/join" className="btn btn-gold">
                          Join the Guild
                        </a>
                        <button type="button" className="btn btn-ghost" onClick={() => setResult({ status: "idle" })}>
                          Back to review
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                        <div>
                          <dt className="field-label">Date</dt>
                          <dd>{dateLabel}</dd>
                        </div>
                        <div>
                          <dt className="field-label">Entry</dt>
                          <dd>{time}</dd>
                        </div>
                      </dl>
                      <p className="mt-8 text-parchment/70">
                        Payment is handled securely by our payment provider — card details are never entered on this website.
                        {location.booking.provider === "demo" && " Payments are not enabled: this checkout runs in demonstration mode."}
                      </p>
                      <button type="button" onClick={checkout} disabled={result.status === "loading"} className="btn btn-gold mt-8">
                        {result.status === "loading" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                        {location.booking.provider === "demo" ? "Complete Demonstration Checkout" : `Proceed to Payment · ${formatMoney(priced.total)}`}
                      </button>
                      {result.status === "error" && (
                        <p className="field-error mt-4" role="alert">
                          {result.message}
                        </p>
                      )}
                    </>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {step < 4 && (
            <div className="mt-10 flex justify-between gap-4">
              <button type="button" className="btn btn-ghost" onClick={() => setStep(step - 1)} disabled={step === 0}>
                Back
              </button>
              <button type="button" className="btn btn-gold" onClick={() => setStep(step + 1)} disabled={!canNext}>
                Continue
              </button>
            </div>
          )}
          {step === 4 && result.status !== "demo" && (
            <button type="button" className="link-gold mt-6 text-sm" onClick={() => setStep(3)}>
              ← Edit upgrades
            </button>
          )}
        </div>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="Order summary">
        <div className="surface-parchment frame relative p-7 sm:p-9">
          <Corners className="text-bronze/50" />
          <p className="eyebrow">Order summary</p>
          <p className="title mt-2 text-2xl text-ink">{location.name}</p>
          <p className="mt-1 text-[0.98rem] text-ink/70">
            {date ? dateLabel : "Choose a date"} {time ? `· ${time}` : ""}
          </p>
          <ul className="mt-6 grid gap-2 border-t border-ink/15 pt-5 text-[0.98rem]" aria-live="polite">
            {priced.lines.length === 0 && <li className="italic text-ink/50">No tickets yet</li>}
            {priced.lines.map((l) => (
              <li key={l.id} className="flex justify-between gap-4 text-ink/85">
                <span>
                  {l.quantity} × {l.label}
                </span>
                <span>{formatMoney(l.amount)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-1 border-t border-ink/15 pt-4 text-ink/80">
            <p className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatMoney(priced.subtotal)}</span>
            </p>
            {priced.taxLabel && (
              <p className="flex justify-between">
                <span>{priced.taxLabel}</span>
                <span>{formatMoney(priced.tax)}</span>
              </p>
            )}
            <p className="mt-2 flex items-baseline justify-between text-ink">
              <span className="title text-lg">Total</span>
              <span className="display text-3xl text-[#7d2f22]">{formatMoney(priced.total)}</span>
            </p>
          </div>
          <p className="mt-5 text-[0.82rem] italic text-ink/55">Prices are provisional placeholders in {location.currency}.</p>
        </div>
        {isPreOpening && (
          <DemoNotice className="mt-6">
            <strong>Tickets are not on sale yet.</strong> Explore the booking flow freely — nothing will be reserved or charged.
          </DemoNotice>
        )}
      </aside>
    </div>
  );
}
