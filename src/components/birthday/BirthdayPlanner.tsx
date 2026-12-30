"use client";

/**
 * Birthday package calculator + inquiry form. The calculator's selections travel with the inquiry.
 * All figures come from src/config/birthdays.ts and are PROVISIONAL estimates.
 */
import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { birthdayPackages, birthdayUpgrades } from "@/config/birthdays";
import { defaultLocation, formatMoney } from "@/config/locations";
import { cta, isPreOpening } from "@/config/site";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Corners, DemoNotice } from "@/components/ui/Ornament";

export function BirthdayPlanner() {
  const pkg = birthdayPackages[0];
  const [children, setChildren] = useState(pkg.minChildren);
  const [selected, setSelected] = useState<string[]>([]);
  const tax = defaultLocation.tax;

  const lines = useMemo(() => {
    const base = { label: `${pkg.name} · ${children} × ${formatMoney(pkg.pricePerChild)}`, amount: children * pkg.pricePerChild };
    const ups = birthdayUpgrades
      .filter((u) => selected.includes(u.id))
      .map((u) => ({ label: u.per === "child" ? `${u.name} · ${children} × ${formatMoney(u.price)}` : u.name, amount: u.per === "child" ? u.price * children : u.price }));
    return [base, ...ups];
  }, [children, selected, pkg]);
  const subtotal = lines.reduce((s, l) => s + l.amount, 0);
  const taxAmt = tax ? Math.round(subtotal * tax.rate * 100) / 100 : 0;
  const total = subtotal + taxAmt;

  const setCount = (n: number) => setChildren(Math.max(pkg.minChildren, Math.min(pkg.maxChildren, Number.isFinite(n) ? Math.round(n) : pkg.minChildren)));
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const groups = [...new Set(birthdayUpgrades.map((u) => u.group))];

  return (
    <>
      <section id="calculator" className="scroll-mt-24 surface-parchment py-24 sm:py-32" aria-labelledby="calc-title">
        <div className="mx-auto max-w-[1300px] px-5 lg:px-10">
          <div className="text-center">
            <p className="eyebrow">The celebration calculator</p>
            <h2 id="calc-title" className="title mt-4 text-4xl text-ink sm:text-5xl">
              Plan Your Legendary Celebration
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-ink/70">Adjust your party and choose upgrades to see an estimated total. Figures are proposed and will be confirmed before booking.</p>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="grid gap-10">
              <fieldset className="frame frame-ink relative bg-[#f3e8cf]/60 p-6 sm:p-8">
                <legend className="sr-only">Number of children</legend>
                <p className="title text-2xl text-ink">How many young adventurers?</p>
                <p className="text-sm italic text-ink/60">
                  Minimum {pkg.minChildren} · up to {pkg.maxChildren} (proposed)
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <button type="button" className="btn btn-ink !px-4" onClick={() => setCount(children - 1)} disabled={children <= pkg.minChildren} aria-label="One fewer child">
                    <Minus className="h-4 w-4" />
                  </button>
                  <label className="sr-only" htmlFor="kids">
                    Number of children
                  </label>
                  <input
                    id="kids"
                    type="number"
                    inputMode="numeric"
                    min={pkg.minChildren}
                    max={pkg.maxChildren}
                    value={children}
                    onChange={(e) => setCount(Number(e.target.value))}
                    className="input !w-24 text-center font-[family-name:var(--font-display)] !text-3xl"
                  />
                  <button type="button" className="btn btn-ink !px-4" onClick={() => setCount(children + 1)} disabled={children >= pkg.maxChildren} aria-label="One more child">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <input
                  type="range"
                  min={pkg.minChildren}
                  max={pkg.maxChildren}
                  value={children}
                  onChange={(e) => setCount(Number(e.target.value))}
                  className="mt-6 w-full accent-[#7d2f22]"
                  aria-label="Number of children slider"
                />
              </fieldset>

              <fieldset>
                <legend className="title text-2xl text-ink">Enchant your celebration</legend>
                <div className="mt-6 grid gap-8">
                  {groups.map((g) => (
                    <div key={g}>
                      <p className="eyebrow mb-3">{g}</p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {birthdayUpgrades
                          .filter((u) => u.group === g)
                          .map((u) => {
                            const on = selected.includes(u.id);
                            return (
                              <label
                                key={u.id}
                                className={`flex cursor-pointer gap-3 border p-4 transition-colors ${on ? "border-[#7d2f22] bg-[#7d2f22]/[0.07]" : "border-ink/20 hover:border-ink/40"}`}
                              >
                                <input type="checkbox" className="check !border-[#7d2f22]" checked={on} onChange={() => toggle(u.id)} />
                                <span>
                                  <span className="title block text-[1rem] text-ink">{u.name}</span>
                                  <span className="block text-[0.95rem] leading-snug text-ink/65">{u.description}</span>
                                  <span className="mt-1 block text-sm font-semibold text-[#7d2f22]">
                                    {formatMoney(u.price)} {u.per === "child" ? "per child" : "per party"}
                                  </span>
                                </span>
                              </label>
                            );
                          })}
                      </div>
                    </div>
                  ))}
                </div>
              </fieldset>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start" aria-live="polite">
              <div className="surface-stone frame relative p-7 text-parchment sm:p-9">
                <Corners />
                <p className="eyebrow">Estimated total</p>
                <p className="display gold-foil mt-3 text-5xl">{formatMoney(total)}</p>
                <p className="mt-1 text-sm text-parchment/60">CAD{tax ? `, including ${tax.label}` : ""} · estimate only</p>
                <ul className="mt-6 grid gap-2 border-t border-gold/20 pt-5 text-[0.95rem]">
                  {lines.map((l) => (
                    <li key={l.label} className="flex justify-between gap-4">
                      <span className="text-parchment/75">{l.label}</span>
                      <span>{formatMoney(l.amount)}</span>
                    </li>
                  ))}
                  <li className="flex justify-between gap-4 border-t border-gold/15 pt-2">
                    <span className="text-parchment/75">Subtotal</span>
                    <span>{formatMoney(subtotal)}</span>
                  </li>
                  {tax && (
                    <li className="flex justify-between gap-4">
                      <span className="text-parchment/75">{tax.label}</span>
                      <span>{formatMoney(taxAmt)}</span>
                    </li>
                  )}
                </ul>
                <p className="mt-5 text-[0.85rem] text-parchment/55">Includes: {pkg.includes.join(", ").toLowerCase()}.</p>
                <a href="#inquiry" className="btn btn-gold mt-7 w-full">
                  {cta.birthdayCta}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section id="inquiry" className="scroll-mt-24 surface-stone py-24 sm:py-32" aria-labelledby="inquiry-title">
        <div className="mx-auto max-w-3xl px-5">
          <p className="eyebrow text-center">{isPreOpening ? "Birthday interest registration" : "Birthday inquiry"}</p>
          <h2 id="inquiry-title" className="title gold-foil mt-4 text-center text-4xl sm:text-5xl">
            Send Word to the Guild
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-parchment/70">
            {isPreOpening
              ? "Bookings aren't open yet. Register your interest and we'll contact you when celebration dates become available. Nothing is booked or charged."
              : "Tell us about your celebration and our team will confirm availability and details."}
          </p>
          <DemoNotice className="mt-8">
            Your estimate ({children} children{selected.length ? `, ${selected.length} upgrade${selected.length > 1 ? "s" : ""}` : ""}, approx. {formatMoney(total)}) will be included with
            your inquiry. Please don&rsquo;t include children&rsquo;s personal details beyond first name and age.
          </DemoNotice>
          <div className="mt-10">
            <InquiryForm
              kind="birthday"
              label="Birthday inquiry"
              submitLabel={cta.birthdayCta}
              sentTitle="Your inquiry has been received"
              extra={{ children: String(children), upgrades: selected, estimatedTotal: total, package: pkg.id }}
              fields={[
                { name: "parentName", label: "Parent or guardian name", required: true, autoComplete: "name" },
                { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                { name: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel" },
                { name: "preferredDate", label: "Preferred date", type: "date", required: true },
                { name: "alternateDate", label: "Alternate date (optional)", type: "date" },
                { name: "guests", label: "Total guests incl. adults", type: "number", min: 1, max: 80, defaultValue: String(children + 2) },
                { name: "birthdayChild", label: "Birthday adventurer's first name & age (optional)", hint: "First name only, please", full: true },
                { name: "requirements", label: "Additional requirements", type: "textarea", hint: "Allergies, accessibility needs, questions — anything we should know" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
