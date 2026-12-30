import { Rune } from "@/components/brand/Brand";

/** Animated ornamental divider: hairlines + central rune lozenge */
export function Divider({ className = "", tone = "gold" }: { className?: string; tone?: "gold" | "ink" }) {
  const c = tone === "gold" ? "text-gold" : "text-bronze";
  return (
    <div className={`flex items-center justify-center gap-4 ${c} ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-current opacity-70 sm:w-28" />
      <svg width="10" height="10" viewBox="0 0 10 10">
        <path d="M5 0L10 5L5 10L0 5Z" fill="currentColor" opacity="0.7" />
      </svg>
      <Rune i={3} size={22} className="rune-glow" />
      <svg width="10" height="10" viewBox="0 0 10 10">
        <path d="M5 0L10 5L5 10L0 5Z" fill="currentColor" opacity="0.7" />
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-current opacity-70 sm:w-28" />
    </div>
  );
}

/** Corner flourishes for ornate frames */
export function Corners({ className = "text-gold/70" }: { className?: string }) {
  const path = "M2,30V8Q2,2 8,2H30M8,10h8M10,8v8";
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute inset-2 ${className}`}>
      {[
        "left-0 top-0",
        "right-0 top-0 -scale-x-100",
        "left-0 bottom-0 -scale-y-100",
        "right-0 bottom-0 -scale-100",
      ].map((pos) => (
        <svg key={pos} viewBox="0 0 32 32" className={`absolute h-7 w-7 ${pos}`}>
          <path d={path} fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      ))}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "center",
  tone = "gold",
  as: Tag = "h2",
  id,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  align?: "center" | "left";
  tone?: "gold" | "ink";
  as?: "h1" | "h2" | "h3";
  id?: string;
}) {
  const a = align === "center" ? "text-center mx-auto items-center" : "text-left items-start";
  return (
    <div className={`flex max-w-3xl flex-col gap-5 ${a}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag id={id} className={`title text-4xl sm:text-5xl lg:text-6xl ${tone === "gold" ? "gold-foil" : "text-ink"}`}>
        {title}
      </Tag>
      {align === "center" && <Divider tone={tone} className="my-1" />}
      {children && <div className={`lede ${tone === "gold" ? "text-parchment/85" : "text-ink/80"}`}>{children}</div>}
    </div>
  );
}

/** Wax-seal style badge marking provisional / unconfirmed information */
export function ProvisionalSeal({ label = "Provisional", className = "" }: { label?: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border border-current/40 px-2 py-0.5 font-[family-name:var(--font-title)] text-[0.62rem] tracking-[0.22em] uppercase ${className}`}
    >
      <svg width="8" height="8" viewBox="0 0 10 10" aria-hidden="true">
        <path d="M5 0L10 5L5 10L0 5Z" fill="currentColor" />
      </svg>
      {label}
    </span>
  );
}

/** Honest demonstration-mode notice */
export function DemoNotice({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div role="note" className={`flex gap-3 border border-candle/40 bg-candle/[0.07] px-4 py-3 text-[0.95rem] leading-snug text-parchment/90 ${className}`}>
      <Rune i={5} size={18} className="mt-0.5 flex-none text-candle" />
      <div>{children}</div>
    </div>
  );
}
