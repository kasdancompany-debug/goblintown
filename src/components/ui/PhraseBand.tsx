import { site } from "@/config/site";

/** Slow, endless band of Goblintown phrases — an engraved frieze between sections. */
export function PhraseBand() {
  const items = [...site.phrases, ...site.phrases];
  return (
    <div className="relative overflow-hidden border-y border-gold/20 bg-[#0b100d] py-6" aria-hidden="true">
      <div className="marquee flex w-max gap-12 whitespace-nowrap">
        {items.map((p, i) => (
          <span key={i} className="flex items-center gap-12 font-[family-name:var(--font-title)] text-lg tracking-[0.24em] text-gold/75 uppercase">
            {p}
            <svg width="12" height="12" viewBox="0 0 10 10" className="text-candle">
              <path d="M5 0L10 5L5 10L0 5Z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
