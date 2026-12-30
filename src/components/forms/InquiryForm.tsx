"use client";

import { useRef } from "react";
import { site } from "@/config/site";
import { focusFirstError, isEmail, submitForm, useFormState, type Errors } from "@/lib/forms";
import { Checkbox, FormResult, Honeypot, SelectField, SubmitButton, TextField } from "./Fields";

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "number" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  full?: boolean;
  hint?: string;
  autoComplete?: string;
  min?: number;
  max?: number;
  defaultValue?: string;
};

/** Schema-driven enquiry form used for contact, groups, careers and birthdays. */
export function InquiryForm({
  kind,
  fields,
  submitLabel = "Send",
  sentTitle,
  extra,
  allowMarketing = true,
  label,
}: {
  kind: string;
  fields: FieldDef[];
  submitLabel?: string;
  sentTitle?: string;
  /** additional data merged into the payload (e.g. calculator selection) */
  extra?: Record<string, unknown>;
  allowMarketing?: boolean;
  label: string;
}) {
  const { state, setState, errors, setErrors } = useFormState();
  const ref = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data: Record<string, unknown> = { ...extra, website: String(fd.get("website") ?? "") };
    const errs: Errors = {};
    for (const f of fields) {
      const v = String(fd.get(f.name) ?? "").trim();
      data[f.name] = v;
      if (f.required && !v) errs[f.name] = `Please provide ${f.label.toLowerCase()}.`;
      else if (f.type === "email" && v && !isEmail(v)) errs[f.name] = "Please enter a valid email address.";
      else if (f.type === "number" && v && ((f.min !== undefined && Number(v) < f.min) || (f.max !== undefined && Number(v) > f.max)))
        errs[f.name] = `Please enter a number between ${f.min} and ${f.max}.`;
      else if (f.type === "date" && v && new Date(v) < new Date(new Date().toDateString())) errs[f.name] = "Please choose a future date.";
    }
    data.marketingConsent = fd.get("marketingConsent") === "on";
    setErrors(errs);
    if (Object.keys(errs).length) return focusFirstError(ref.current, errs);
    setState({ status: "submitting" });
    setState(await submitForm(kind, data));
  }

  if (state.status === "sent" || state.status === "demo") {
    return <FormResult state={state} sentTitle={sentTitle} onReset={() => setState({ status: "idle" })} />;
  }

  return (
    <form ref={ref} onSubmit={onSubmit} noValidate className="relative grid gap-5" aria-label={label}>
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) =>
          f.type === "select" ? (
            <SelectField key={f.name} name={f.name} label={f.label} required={f.required} options={f.options ?? []} error={errors[f.name]} className={f.full ? "sm:col-span-2" : ""} defaultValue={f.defaultValue} />
          ) : (
            <TextField
              key={f.name}
              name={f.name}
              label={f.label}
              type={f.type === "textarea" ? undefined : f.type ?? "text"}
              textarea={f.type === "textarea"}
              required={f.required}
              hint={f.hint}
              autoComplete={f.autoComplete}
              min={f.min}
              max={f.max}
              defaultValue={f.defaultValue}
              error={errors[f.name]}
              className={f.full || f.type === "textarea" ? "sm:col-span-2" : ""}
            />
          ),
        )}
      </div>
      {allowMarketing && (
        <Checkbox name="marketingConsent">
          <span className="text-[0.92rem] opacity-85">
            Optional: I&rsquo;d also like to receive Goblintown news and offers by email from {site.company}. I can unsubscribe at any time.
          </span>
        </Checkbox>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton state={state}>{submitLabel}</SubmitButton>
        <FormResult state={state} />
      </div>
      <p className="text-[0.8rem] opacity-60">
        We use these details only to respond to your enquiry. See our{" "}
        <a href="/privacy" className="link-gold">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
