# Assumptions & Items Requiring Confirmation

Everything below was decided provisionally so the website could be built end-to-end. **Nothing here should be treated as confirmed until Kasdan Co. signs off.** Every item maps to a single config field, so confirming it is a one-line change.

## Business & identity
| Item | Current value | Where |
| --- | --- | --- |
| Website domain | `https://www.goblintown.ca` (placeholder — not verified as registered) | `NEXT_PUBLIC_SITE_URL` |
| Contact email | `hello@goblintown.ca` (placeholder inbox) | `NEXT_PUBLIC_CONTACT_EMAIL` |
| Phone number | None published | `site.phone`, `locations[].phone` |
| Social media accounts | None published | `site.social` |
| Trademark | "Goblintown™" is used in the footer. Trademark availability and clearance are **not** verified | Footer |
| Founders / team names & bios | Not published (team section hidden) | `visit.ts → team` |

## Location & operations
| Item | Status |
| --- | --- |
| Street address, postal code, coordinates | **Not invented.** Shown as "to be announced" |
| Opening date | To be announced |
| Operating hours | To be announced. Time slots 10:00–17:00 are *sample* slots for the booking preview only |
| Parking | To be confirmed with the address |
| Visit duration | "60–90 minutes" is a provisional estimate |
| Recommended ages | "~4–12" is a provisional design target |
| Supervision policy | Intended: children accompanied by an adult. Final policy TBC |
| Admission policies (re-entry, refunds, rescheduling) | Not yet written |
| Outside food / cake policy | Intended to allow birthday cakes, subject to food-safety rules |
| Accessibility features | Described as *intentions* (step-free routes, sensory-friendly sessions) |
| Capacity / maximum party size | Birthday max of 24 children is a placeholder |

## Pricing (all CAD, all provisional placeholders)
| Ticket / item | Price |
| --- | --- |
| Adventurer (4–12) | $24 |
| Elder Adventurer (13+) | $19 |
| Companion (accompanying adult) | $9 |
| Little Sprout (3 and under) | Free |
| Keep Your Wand upgrade | $12 |
| Goblin Gold Pouch | $6 |
| Tavern Treat | $8 |
| Tax | Ontario HST 13% applied to all items. **Confirm treatment for food and children's admission with an accountant** |

### Birthday package (supplied in the brief, still pending confirmation)
- The Adventurer's Celebration: **$25 CAD per child, minimum 8**. Includes admission, standard wands, pizza, two pitchers of pop and a designated space.
- The upgrade prices are invented placeholders: premium wands $15/child, exclusive quest $60, character video $35, extra food $40, themed cake $55, treasure bags $10/child, extra 30 minutes $50.
- Party duration isn't stated anywhere yet. Confirm and add it to the package.

## Attraction concepts (creative, not confirmed builds)
- **Landmarks:** Goblin Gate, Enchanted Hollow, Rune Chamber, Goblin Treasury, Kasdan Tavern, Adventurer's Guild, Forgotten Mines. The map is an illustrated story map, explicitly *not* a floor plan.
- **Characters:** Donobaris, Gribble Goldtooth, Bramblewick, Captain Ironroot, the Shadow Merchant. Personalities and backstories were written for this site.
- **Lore:** all history, traditions, society and legendary adventurers are original and provisional.
- **Quests:** five preview concepts. Difficulty and age guidance are illustrative.
- **Wands:** four product concepts. Woods, finishes and "affinities" are creative descriptions, not manufacturing specs. Prices are TBA, and none are purchasable.
- **Wand technology:** the copy only says wands are *intended* to interact with objects. No capabilities are claimed.
- **Goblin Gold & the GTM:** a planned reward system. What gold can be redeemed for is deliberately unannounced.
- **Kasdan Tavern menu:** all categories and dishes are proposed. Every price is "TBA". No allergen information is published yet.
- **Gift cards, group rates, merchandise store, character introduction videos and personalised character messages** are all planned features that don't exist yet.

## Content flagged as sample
- All four Chronicles entries are `sample: true` and say so on the page.
- All imagery is generated, illustrative placeholder artwork (see MEDIA_PRODUCTION_GUIDE.md). Captions read "Illustrative placeholder".
- The trailer and hero video don't exist yet. The modal says "In production".

## Legal & compliance (needs professional review)
- The Privacy Policy and Terms are **drafts** written with PIPEDA and CASL in mind. They must be reviewed by counsel.
- **CASL:** express opt-in via an unticked checkbox, sender identification and an unsubscribe notice are implemented. A double opt-in provider is recommended, and consent records should be retained.
- **Children's privacy:** no children's data is requested. The Guild prototype stores data in localStorage only. Future accounts should be parent-managed (PIPEDA; consider COPPA if expanding to the USA).
- **Accessibility:** the site targets WCAG 2.1 AA / AODA. A formal audit is recommended before launch.
- **Demonstration features:** demo gold is stated to have no monetary value, and the booking preview takes no payment.

## Technical integrations (not connected)
| Integration | State |
| --- | --- |
| Mailing list provider | Not connected → set `NEWSLETTER_WEBHOOK_URL` |
| Enquiry forms (birthday, contact, groups, careers) | Not connected → set webhooks |
| Payments | Stripe Checkout path implemented but **locked**. It needs operating mode + `booking.provider: "stripe"` + `STRIPE_SECRET_KEY` + `PAYMENTS_AUTHORISED=true` |
| External booking system (Roller/Bookeo/etc.) | Modelled (`booking.provider: "external"`), not chosen |
| Real-time availability | Not implemented. The preview calendar makes no availability claims |
| Analytics / cookie banner | None installed (so no cookie banner is required yet) |
| E-commerce (wands, merchandise, gift cards) | Data model ready (`purchasable`, `price`), no cart connected |
| Hosting | Assumed Vercel. Any Node 20+ host works |
