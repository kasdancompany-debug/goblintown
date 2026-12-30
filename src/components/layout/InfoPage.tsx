import { Divider } from "@/components/ui/Ornament";

/** Quiet editorial layout for policy and information pages. */
export function InfoPage({ eyebrow, title, intro, updated, children }: { eyebrow: string; title: string; intro?: string; updated?: string; children: React.ReactNode }) {
  return (
    <div className="surface-parchment min-h-screen pb-28 pt-40">
      <div className="mx-auto max-w-3xl px-5">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display mt-4 text-4xl text-ink sm:text-6xl">{title}</h1>
        {intro && <p className="lede mt-6 text-ink/75">{intro}</p>}
        {updated && <p className="mt-4 text-sm italic text-ink/55">Last updated {updated}</p>}
        <Divider tone="ink" className="my-12" />
        <div className="info-prose text-[1.1rem] text-ink/85">{children}</div>
      </div>
    </div>
  );
}
