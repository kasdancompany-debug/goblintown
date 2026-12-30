"use client";

import { useState } from "react";

export type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "sent" }
  | { status: "demo" }
  | { status: "error"; message: string; fields?: string[] };

export async function submitForm(kind: string, data: Record<string, unknown>): Promise<SubmitState> {
  try {
    const res = await fetch(`/api/forms/${kind}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));
    if (json.status === "sent" || json.status === "demo") return { status: json.status };
    return { status: "error", message: json.message ?? "Something went wrong. Please try again.", fields: json.fields };
  } catch {
    return { status: "error", message: "We couldn't reach the server. Check your connection and try again." };
  }
}

/** Minimal client-side validation; errors keyed by field name */
export type Errors = Record<string, string>;

export function useFormState() {
  const [state, setState] = useState<SubmitState>({ status: "idle" });
  const [errors, setErrors] = useState<Errors>({});
  return { state, setState, errors, setErrors };
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** Focus the first invalid field for keyboard & screen-reader users */
export function focusFirstError(form: HTMLFormElement | null, errors: Errors) {
  const first = Object.keys(errors)[0];
  if (!first || !form) return;
  const el = form.querySelector<HTMLElement>(`[name="${first}"]`);
  el?.focus();
}
