/**
 * External service configuration (server-side only). Nothing is "connected" unless the matching
 * environment variable is set. See README.md → "Connecting services".
 */
export const integrations = {
  /** Generic JSON webhook (Zapier, Make, Formspree, a CRM, etc.) per form type */
  forms: {
    newsletter: process.env.NEWSLETTER_WEBHOOK_URL ?? null,
    birthday: process.env.BIRTHDAY_WEBHOOK_URL ?? process.env.FORMS_WEBHOOK_URL ?? null,
    contact: process.env.CONTACT_WEBHOOK_URL ?? process.env.FORMS_WEBHOOK_URL ?? null,
    groups: process.env.GROUPS_WEBHOOK_URL ?? process.env.FORMS_WEBHOOK_URL ?? null,
    careers: process.env.CAREERS_WEBHOOK_URL ?? process.env.FORMS_WEBHOOK_URL ?? null,
  },
  /** Live payments are refused unless BOTH a key and explicit authorisation flag are present. */
  stripe: {
    secretKey: process.env.STRIPE_SECRET_KEY ?? null,
    paymentsAuthorised: process.env.PAYMENTS_AUTHORISED === "true",
  },
} as const;

export type FormKind = keyof typeof integrations.forms;
export const isFormKind = (k: string): k is FormKind => k in integrations.forms;
