import { testimonials } from "@/config/visit";
import { SectionHeading } from "./Ornament";

/** Renders nothing until authentic testimonials are added to src/config/visit.ts. */
export function Testimonials({ title = "Tales from Returning Adventurers" }: { title?: string }) {
  if (testimonials.length === 0) return null;
  return (
    <section className="surface-forest py-24" aria-label="Testimonials">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="In their own words" title={title} />
        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name + t.quote} className="frame p-8">
              <blockquote className="font-[family-name:var(--font-serif)] text-xl italic">&ldquo;{t.quote}&rdquo;</blockquote>
              <p className="eyebrow mt-6">{t.name}</p>
              {t.context && <p className="text-sm opacity-60">{t.context}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
