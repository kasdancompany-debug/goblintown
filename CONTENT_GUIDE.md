# Goblintown Content Guide

All website content lives in **`src/config/`**. You never need to touch a component to change text, prices or information. Edit the file, save, and the dev server updates instantly. In production, redeploy.

> **Golden rules**
> 1. Never publish unconfirmed facts as confirmed. Use the `confirmed` / `placeholder` / `sample` flags. They control the "Provisional" seals and notices visitors see.
> 2. Never invent testimonials, reviews, visitor numbers, awards or press coverage.
> 3. Never publish quest solutions.

---

## Site-wide

**`src/config/site.ts`**
| Field | Controls |
| --- | --- |
| `tagline`, `description` | Header/footer tagline, default SEO description |
| `email` | Contact address everywhere (or set `NEXT_PUBLIC_CONTACT_EMAIL`) |
| `mailingList.name` / `.pitch` | Adventurer's Guild mailing-list copy |
| `social.*` | Footer social links. They stay hidden while `null` |
| `phrases` | The scrolling phrase band on the homepage |
| `modeCopy` | CTA labels and links for each operating mode |

**Operating mode:** see the README. Set `NEXT_PUBLIC_SITE_MODE`.

**Navigation:** `src/config/navigation.ts` (header dropdowns and footer columns).

---

## Locations, hours & ticket prices

**`src/config/locations.ts`**. Each location contains:

```ts
address: null,              // → { street: "123 Example St", postalCode: "P6A 0A0" } when confirmed
geo: null,                  // → { lat: 46.52, lng: -84.33 } (feeds Google structured data)
hours: null,                // → [{ day: "Monday–Friday", hours: "10:00–18:00" }, ...]
openingDate: null,          // → "Spring 2027" or "May 15, 2027"
tax: { label: "HST (13%)", rate: 0.13 },
tickets: [{ id, name, description, price, minAge?, maxAge? }],
ticketUpgrades: [{ id, name, description, price, per: "order" | "guest" }],
timeSlots: ["10:00", "11:00", ...],
booking: { provider: "demo" | "stripe" | "external", externalUrl },
seo: { title, description, keywords },
```

- Prices are in CAD, **before tax**. The booking summary adds tax automatically.
- A ticket priced `0` displays as "Free". It must be accompanied by a paying guest (enforced in `lib/booking/pricing.ts`).
- To add a city, copy the whole object and change the values. Keep `status: "pre-opening"` until it's public.

## Visitor information
**`src/config/visit.ts`** → `visitInfo`. Each block has `title`, `body` and `confirmed`. Set `confirmed: true` to remove the "Provisional" seal.

## FAQs
**`src/config/faqs.ts`**. There are three lists: `gameplayFaqs` (Experience page), `birthdayFaqs` and `visitFaqs`. They're also published as FAQ structured data for Google.

---

## Birthdays
**`src/config/birthdays.ts`**
- `birthdayPackages[0]` is the featured package: `pricePerChild`, `minChildren`, `maxChildren` and the `includes` list.
- `birthdayUpgrades` lists the upgrades, each with `group` (Magic / Feast / Keepsakes / Time), `price` and `per: "child" | "order"`.
- The calculator, homepage section, birthday page and the inquiry payload all read from here.
- Set `confirmed: true` once the package is final.

## Kasdan Tavern menu
**`src/config/tavern.ts`**
- Set `tavern.confirmed = true` when the menu is final. This removes the "Proposed menu" notice.
- Each category has `name`, `epithet`, `image` and `items`. Items have `price: number | null`, and `null` shows "Price TBA".
- Update `dietaryNote` with the confirmed allergen policy.

---

## Characters
**`src/config/characters.ts`**. Each character automatically gets a detail page at `/lore/<slug>`.
| Field | Notes |
| --- | --- |
| `slug` | URL. Don't change it after launch (links and SEO depend on it) |
| `title`, `short`, `quote`, `quotes[]` | Displayed copy |
| `accent` | Hex colour that relights their stage and shader |
| `portrait` | A key from `media.characters` |
| `video` | MP4 path for their introduction video. `null` shows "coming soon" |
| `biography[]`, `facts[]`, `personality[]`, `silhouette` | Detail page |

Link a character to landmarks with `character: "<slug>"` in `realm.ts`, and to quests with `giver: "<slug>"` in `quests.ts`.

## Quests
**`src/config/quests.ts`**. Fields: `title`, `hook`, `narrative[]`, `difficulty` (1–5 → Apprentice…Legend), `ages`, `party`, `skills[]`, `giver`, `landmark` and `whisper` (a hint, **never** a solution).

## Realm map landmarks
**`src/config/realm.ts`**. `x` and `y` are percentages on the illustrated map (0 = left/top). Move a marker by adjusting them. `icon` is one of `gate, tree, rune, coin, tankard, shield, pick`.

## Wands
**`src/config/wands.ts`**. Once online merchandise sales exist, set `price` and `purchasable: true`. The showcase then shows an "Add to satchel" button. Wire that button to your cart (e.g. Shopify Buy SDK) in `components/wands/WandShowcase.tsx`.

## Lore
**`src/config/lore.ts`**. `loreEras` (timeline), `loreTraditions`, `goblinSociety` and `legendaryAdventurers`.

## Website riddles (GTM demo & Guild)
**`src/config/riddles.ts`**. Each riddle has a `prompt`, accepted `answers` (matching ignores case and punctuation), a `hint` and a demo `reward`. These are for the website only. Keep them separate from the attraction's real puzzles.

---

## The Goblintown Chronicles (journal)
**`src/config/chronicles.ts`**. To add an entry, add an object:
```ts
{
  slug: "the-first-wall-goes-up",
  title: "The First Wall Goes Up",
  date: "2027-02-14",
  category: "Construction",      // Founders | Concept Art | Characters | Design | Construction | Technology
  excerpt: "One sentence for cards and SEO.",
  cover: media.behindTheScenes.workshop,
  sample: false,
  body: [
    { type: "p", text: "Paragraph…" },
    { type: "h", text: "Subheading" },
    { type: "quote", text: "A pull quote", cite: "Who said it" },
    { type: "image", image: media.conceptArt.gate },
  ],
}
```
The four launch entries are flagged `sample: true`. Replace or delete them once real updates exist.

## Testimonials, team & careers
**`src/config/visit.ts`**
- `testimonials`: the section is **hidden while empty**. Only add genuine, permission-granted quotes.
- `team`: the "Meet the Makers" grid on Our Story stays hidden until populated.
- `careers`: set `open: true` and add `roles` when hiring.

## SEO
- Each page sets its own title and description via `pageMetadata()` at the top of `src/app/<page>/page.tsx`.
- Local search phrases are woven into page copy and the location's `seo.keywords`. Write naturally; don't stuff keywords.
- Structured data (TouristAttraction, FAQPage, BlogPosting) is generated automatically from config.
