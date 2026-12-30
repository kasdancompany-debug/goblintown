import { cta } from "./site";

export type NavLink = { label: string; href: string; description?: string };
export type NavItem = NavLink & { children?: NavLink[] };

export const mainNav: NavItem[] = [
  {
    label: "The Experience",
    href: "/experience",
    children: [
      { label: "How the Adventure Works", href: "/experience", description: "Wands, quests, exploration and rewards" },
      { label: "Quests", href: "/quests", description: "Preview the stories that await" },
      { label: "Wands & Goblin Gold", href: "/wands-and-gold", description: "Your key to another world" },
      { label: "The Adventurer's Guild", href: "/guild", description: "Begin your legend online" },
    ],
  },
  {
    label: "Explore the Realm",
    href: "/realm",
    children: [
      { label: "The Realm Map", href: "/realm", description: "Landmarks of the hidden kingdom" },
      { label: "Characters & Lore", href: "/lore", description: "Meet the inhabitants" },
    ],
  },
  {
    label: "Birthdays & Groups",
    href: "/birthdays",
    children: [
      { label: "Birthday Adventures", href: "/birthdays", description: "A birthday worthy of a legend" },
      { label: "Group Bookings", href: "/groups", description: "Schools, camps and community groups" },
      { label: "Gift Cards", href: "/gift-cards", description: "Give the gift of adventure" },
    ],
  },
  { label: "Kasdan Tavern", href: "/tavern" },
  {
    label: "Plan Your Visit",
    href: "/visit",
    children: [
      { label: "Visitor Information", href: "/visit", description: "Location, hours and policies" },
      { label: cta.tickets.label, href: cta.tickets.href, description: "Admission and ticket types" },
      { label: "Accessibility", href: "/accessibility", description: "Our commitment to every adventurer" },
      { label: "Contact", href: "/contact", description: "Send word to the kingdom" },
    ],
  },
  {
    label: "Our Story",
    href: "/our-story",
    children: [
      { label: "Built by Dreamers", href: "/our-story", description: "The family behind Goblintown" },
      { label: "The Goblintown Chronicles", href: "/chronicles", description: "Development journal" },
      { label: "Careers", href: "/careers", description: "Join the crew" },
    ],
  },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "The Kingdom",
    links: [
      { label: "The Experience", href: "/experience" },
      { label: "Explore the Realm", href: "/realm" },
      { label: "Quests", href: "/quests" },
      { label: "Characters & Lore", href: "/lore" },
      { label: "Wands & Goblin Gold", href: "/wands-and-gold" },
      { label: "Adventurer's Guild", href: "/guild" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: cta.tickets.label, href: cta.tickets.href },
      { label: "Plan Your Visit", href: "/visit" },
      { label: "Kasdan Tavern", href: "/tavern" },
      { label: "Birthdays", href: "/birthdays" },
      { label: "Group Bookings", href: "/groups" },
      { label: "Gift Cards", href: "/gift-cards" },
    ],
  },
  {
    title: "Kasdan Co.",
    links: [
      { label: "Our Story", href: "/our-story" },
      { label: "The Chronicles", href: "/chronicles" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];
