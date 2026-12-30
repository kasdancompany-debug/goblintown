"use client";

import { useRef } from "react";
import { site } from "@/config/site";
import { focusFirstError, isEmail, submitForm, useFormState, type Errors } from "@/lib/forms";
import { Checkbox, FormResult, Honeypot, SubmitButton, TextField } from "./Fields";

/**
 * The Goblintown Adventurer's Guild mailing list.
 * CASL: express consent via an unticked checkbox, sender identification and unsubscribe notice.
 * Collects a parent/guardian email only — never children's details.
 */
export function NewsletterForm({ compact = false, source = "website" }: { compact?: boolean; source?: string }) {
  const { state, setState, errors, setErrors } = useFormState();
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      firstName: String(fd.get("firstName") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      consent: fd.get("consent") === "on",
      interests: fd.getAll("interests"),
      website: String(fd.get("website") ?? ""),
      source,
    };
    const errs: Errors = {};
    if (!isEmail(data.email)) errs.email = "Please enter a valid email address.";
    if (!data.consent) errs.consent = "Please confirm you'd like to receive emails from us.";
    setErrors(errs);
    if (Object.keys(errs).length) return focusFirstError(formRef.current, errs);
    setState({ status: "submitting" });
    setState(await submitForm("newsletter", data));
  }

  if (state.status === "sent" || state.status === "demo") {
    return (
      <FormResult
        state={state}
        sentTitle="Welcome to the Guild"
        sentBody="Please check your inbox to confirm your subscription. Secret announcements will follow."
        onReset={() => setState({ status: "idle" })}
      />
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative grid gap-5" aria-label={`Join ${site.mailingList.name}`}>
      <Honeypot />
      <div className={`grid gap-4 ${compact ? "sm:grid-cols-[1fr_1.4fr]" : "sm:grid-cols-2"}`}>
        <TextField label="First name" name="firstName" autoComplete="given-name" placeholder="Optional" />
        <TextField label="Parent or guardian email" name="email" type="email" autoComplete="email" required error={errors.email} />
      </div>
      {!compact && (
        <fieldset className="grid gap-2">
          <legend className="field-label mb-2">I&rsquo;m most interested in</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {["Opening announcements", "Birthday parties", "Behind the scenes"].map((i) => (
              <Checkbox key={i} name="interests" value={i}>
                {i}
              </Checkbox>
            ))}
          </div>
        </fieldset>
      )}
      <Checkbox name="consent" error={errors.consent}>
        <span className="text-[0.92rem] opacity-90">
          Yes, I would like to receive emails from {site.company} about Goblintown, including opening news, previews and offers. I can unsubscribe at any time.
        </span>
      </Checkbox>
      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton state={state}>Join the Guild</SubmitButton>
        <FormResult state={state} />
      </div>
      <p className="text-[0.8rem] leading-relaxed opacity-60">
        Sent by {site.company}, Sault Ste. Marie, Ontario, Canada · {site.email}. Every email includes an unsubscribe link. We never ask for children&rsquo;s personal
        information. See our <a href="/privacy" className="link-gold">Privacy Policy</a>.
      </p>
    </form>
  );
}
