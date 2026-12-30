# GOBLINTOWN — Official Website

*Beyond the Ordinary. Beneath the Enchanted.*

The website for **Goblintown**, an immersive indoor fantasy adventure for families by **Kasdan Co.**, launching in Sault Ste. Marie, Ontario.

It's built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion**. A custom **WebGL atmosphere shader** and a **multi-plane parallax diorama** carry the cinematic look.

| Document | Purpose |
| --- | --- |
| [CONTENT_GUIDE.md](CONTENT_GUIDE.md) | Updating text, prices, characters, quests, menus, locations and hours |
| [MEDIA_PRODUCTION_GUIDE.md](MEDIA_PRODUCTION_GUIDE.md) | Replacing every placeholder with production photography and video, plus the trailer shot list |
| [ASSUMPTIONS.md](ASSUMPTIONS.md) | Everything provisional that needs confirming before launch |
| [.env.example](.env.example) | Every environment variable, documented |

---

## Quick start

```bash
npm install
cp .env.example .env.local     # optional: everything works without it
npm run dev                    # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | TypeScript, no emit |
| `npm run check` | typecheck + lint + build |
| `npm run placeholders` | Regenerate all illustrated placeholder artwork (SVG masters + WebP) |
| `npm run qa:functional` | Headless browser tests of every interactive feature (dev server must be running) |
| `npm run qa:screens` | Scroll-through screenshots for visual review |

The QA scripts use `puppeteer-core` with your locally installed Chrome. To use Edge or another browser, set `CHROME_PATH`.

---

## Switching between Pre-Opening and Operating mode

One setting controls the whole site:

```
NEXT_PUBLIC_SITE_MODE=pre-opening   # default
NEXT_PUBLIC_SITE_MODE=operating
```

| | Pre-opening (default) | Operating |
| --- | --- | --- |
| Header CTA | **Join the Guild** → `/join` | **Buy Tickets** → `/tickets` |
| Hero / final CTAs | Mailing list | Ticket booking |
| Tickets page | "Gates not yet open" + mailing list + booking *preview* | Booking flow |
| Birthdays | "Register Birthday Interest" | "Book a Celebration" |
| Status lines | "Opening date to be announced" | Hidden |

The labels live in `src/config/site.ts` (`modeCopy`). After you change the variable, rebuild and redeploy.

---

## Architecture

```
src/
  app/                    Routes (App Router). One folder per page.
    api/forms/[kind]/     Single endpoint for every enquiry form → webhook or honest "demo"
    api/checkout/         Ticket checkout → server-side pricing → demo or Stripe Checkout
    sitemap.ts robots.ts opengraph-image.tsx icon.svg not-found.tsx
  config/                 ← ALL business content & settings. Edit here, not in components.
    site.ts               Brand, mode, contact, mode-dependent CTAs
    navigation.ts         Header + footer navigation
    locations.ts          Locations: address, hours, tickets, upgrades, tax, booking provider, SEO
    birthdays.ts          Birthday packages & upgrades (calculator reads this)
    characters.ts  quests.ts  realm.ts  wands.ts  tavern.ts  lore.ts  chronicles.ts
    faqs.ts  visit.ts (visitor info, testimonials, team, careers)  riddles.ts  guild.ts
    media.ts              Central registry of every image & video
    integrations.ts       Server-side service config (webhooks, Stripe)
  components/
    brand/                Wordmark, Crest, Rune glyphs (original SVG identity)
    effects/              Atmosphere (WebGL), Reveal / Parallax / Embers (Motion)
    home/                 Hero diorama, Journey, CharacterShowcase, FinalCall
    layout/               Header, Footer, PageHero, InfoPage
    realm/ gold/ wands/ birthday/ tickets/ guild/ lore/ media/ forms/ ui/ seo/
  lib/
    booking/pricing.ts    One pricing engine, shared by the UI and the server
    forms.ts              Client form submission & validation helpers
    demoGold.ts           Local-only demo progress store (GTM + Guild)
    seo.ts                Per-page metadata + schema.org JSON-LD
public/media/             Organised media library (see MEDIA_PRODUCTION_GUIDE.md)
scripts/                  Placeholder art generator + QA tooling
```

### Design system
- **Tokens** are in `src/app/globals.css` under `@theme`. The palette is midnight forest, deep emerald, antique gold, weathered bronze, aged parchment, charcoal stone and candlelight.
- **Type:** Cinzel Decorative (display/wordmark), Cinzel (titles/labels), Cormorant Garamond (italic ledes), EB Garamond (body). Fonts are self-hosted via `next/font`.
- **Surfaces:** `.surface-forest`, `.surface-stone`, `.surface-parchment`, `.frame` (ornate hairline frame), plus bevelled `.btn-gold / .btn-ghost / .btn-ink` buttons (deliberately not pills).
- Custom classes live in `@layer components`, so Tailwind utilities always override them.

### Motion & WebGL
- `components/effects/Atmosphere.tsx` is a single fragment shader with no dependencies. It draws fog, god-rays, embers and pointer-reactive depth. It pauses when off-screen or in a hidden tab, renders at reduced resolution, outputs premultiplied light, and fails silently when WebGL isn't available.
- The homepage hero is a four-plane diorama (`public/media/hero/layers/`). Scrolling pushes the camera through the Goblin Gate.
- Everything respects `prefers-reduced-motion`: parallax stops, the shader renders a single still frame, and CSS animations are disabled.

### Adding a location
Append an object to `locations` in `src/config/locations.ts`. It gets `/locations/<slug>`, a sitemap entry, localised SEO and its own prices, hours, tax and booking provider automatically. **Don't** set `status: "announced"` until the location is public.

---

## Connecting services

### Forms (newsletter, birthdays, contact, groups, careers)
Set a webhook URL per form (or `FORMS_WEBHOOK_URL` as a catch-all). Each submission is POSTed as JSON: `{ form, submittedAt, ...fields }`. This works with Zapier, Make, Formspree, HubSpot forms, Mailchimp (via Zapier) and similar services.
Until a webhook is configured, forms validate the input and then show **"This form is not yet connected — your details have not been sent or stored."** They never claim a false success.

Newsletter consent is **CASL-compliant**: the consent box is unticked by default, the sender is identified, an unsubscribe notice is shown, and the consent flag travels with the payload. Use a provider with double opt-in.

### Payments (Stripe)
`/api/checkout` **always recomputes prices from config** and ignores any totals sent by the browser. It only creates a Stripe Checkout Session when all four of these are true: operating mode, `booking.provider: "stripe"`, `STRIPE_SECRET_KEY` set, and `PAYMENTS_AUTHORISED=true`. Card details are never collected on this site.
To use an external attraction booking system instead (e.g. Roller, Bookeo, FareHarbor), set `booking.provider: "external"` and `externalUrl` on the location, then point the CTA there. The provider is already modelled in the types.

### Analytics
None is installed. If you add it, use a privacy-respecting tool and update the Privacy Policy.

---

## Deployment

Vercel is the recommended host (zero configuration):
1. Push the repository to GitHub and import it into Vercel.
2. Add the environment variables from `.env.example`.
3. Set the production domain and update `NEXT_PUBLIC_SITE_URL`.

Any Node 20+ host works too: run `npm ci && npm run build && npm start`. Security headers are set in `next.config.ts`.

### Pre-launch checklist
- [ ] Resolve every item in `ASSUMPTIONS.md`
- [ ] Replace placeholder media (`placeholder: false` in `media.ts`)
- [ ] Connect form webhooks and test each form end-to-end
- [ ] Legal review of `/privacy` and `/terms`
- [ ] Add confirmed address, hours and geo coordinates to the location (they flow into structured data)
- [ ] Switch to `operating` mode only when tickets are genuinely on sale

## Maintenance
- Keep content in `src/config/*`. Components should never hardcode business facts.
- Run `npm run check` and `npm run qa:functional` before each deploy.
- Testimonials stay hidden until real ones are added to `src/config/visit.ts` (`testimonials`). Never invent reviews.
