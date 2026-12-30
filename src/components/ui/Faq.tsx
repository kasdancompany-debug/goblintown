import type { Faq } from "@/config/faqs";
import { JsonLd } from "@/components/seo/JsonLd";

/** Accessible FAQ list using native <details>, with FAQPage structured data. */
export function FaqList({ faqs, tone = "dark" }: { faqs: Faq[]; tone?: "dark" | "parchment" }) {
  const border = tone === "dark" ? "border-gold/20" : "border-ink/20";
  return (
    <>
      <div className={`divide-y ${tone === "dark" ? "divide-gold/20" : "divide-ink/20"} border-y ${border}`}>
        {faqs.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
              <span className={`title text-lg sm:text-xl ${tone === "dark" ? "text-parchment" : "text-ink"}`}>{f.q}</span>
              <span aria-hidden="true" className="mt-1 text-2xl leading-none text-gold transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className={`mt-3 max-w-3xl ${tone === "dark" ? "text-parchment/75" : "text-ink/75"}`}>{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
