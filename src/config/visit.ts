/**
 * Plan Your Visit — information blocks. `confirmed: false` shows a "Provisional" seal.
 * Do not invent an exact address, opening date or confirmed policies.
 */
export type VisitInfo = { id: string; title: string; body: string; confirmed: boolean };

export const visitInfo: VisitInfo[] = [
  { id: "location", title: "Location", body: "Sault Ste. Marie, Ontario, Canada. The exact address will be announced before opening.", confirmed: false },
  { id: "hours", title: "Operating Hours", body: "Hours will be published closer to opening. Timed entry is planned so the kingdom never feels crowded.", confirmed: false },
  { id: "parking", title: "Parking", body: "Parking details will be shared with the confirmed address.", confirmed: false },
  { id: "ages", title: "Recommended Ages", body: "Designed for the whole family, especially adventurers aged around 4 to 12. Younger siblings and grown-ups welcome.", confirmed: false },
  { id: "duration", title: "Visit Duration", body: "Plan for approximately 60–90 minutes inside the kingdom, plus time to feast at Kasdan Tavern.", confirmed: false },
  { id: "admission", title: "Admission Policies", body: "Timed tickets are planned. Policies on re-entry, rescheduling and refunds will be published before tickets go on sale.", confirmed: false },
  { id: "food", title: "Food & Beverage", body: "Kasdan Tavern will serve themed refreshments, pizza, donuts, snacks and coffee. Outside food policy to be confirmed.", confirmed: false },
  { id: "clothing", title: "What to Wear", body: "Comfortable clothes and closed-toe shoes for exploring. Costumes and capes are enthusiastically encouraged.", confirmed: false },
  { id: "supervision", title: "Parent Supervision", body: "Children are expected to be supervised by an accompanying adult. The final supervision policy will be published before opening.", confirmed: false },
  { id: "accessibility", title: "Accessibility", body: "We are designing for wheelchair access, sensory-friendly options and clear wayfinding. Contact us with specific needs.", confirmed: false },
];

/** Authentic testimonials only. The component stays hidden while this array is empty. */
export const testimonials: { quote: string; name: string; context?: string }[] = [];

/** Team profiles for Our Story. Section stays hidden until real profiles are supplied. */
export const team: { name: string; role: string; bio: string; image?: string }[] = [];

export const careers = {
  open: false,
  intro:
    "Goblintown will need performers, storytellers, hosts, tavern keepers, technicians and makers. No roles are open yet — but we'd love to hear from people who want to build something magical in Sault Ste. Marie.",
  roles: [] as { title: string; type: string; summary: string }[],
  interests: ["Guest Experience Host", "Character Performer", "Tavern Team", "Technical & Maintenance", "Set & Prop Fabrication", "Birthday & Events Host"],
};
