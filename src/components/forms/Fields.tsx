"use client";

import { useId } from "react";
import { Check, Loader2 } from "lucide-react";
import type { SubmitState } from "@/lib/forms";
import { site } from "@/config/site";

type FieldProps = {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
};

export function TextField({
  label,
  name,
  error,
  hint,
  required,
  className = "",
  textarea,
  ...rest
}: FieldProps & { textarea?: boolean } & React.InputHTMLAttributes<HTMLInputElement> & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  const common = {
    id,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    required,
    className: "input",
  };
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {textarea ? <textarea rows={5} {...common} {...(rest as React.TextareaHTMLAttributes<HTMLTextAreaElement>)} /> : <input {...common} {...(rest as React.InputHTMLAttributes<HTMLInputElement>)} />}
      {hint && (
        <p id={`${id}-hint`} className="text-sm italic opacity-65">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function SelectField({
  label,
  name,
  error,
  required,
  options,
  className = "",
  ...rest
}: FieldProps & { options: string[] } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId();
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <select id={id} name={name} required={required} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-err` : undefined} className="input" {...rest}>
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-err`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function Checkbox({ name, children, error, ...rest }: { name: string; children: React.ReactNode; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-[0.98rem] leading-snug">
        <input id={id} name={name} type="checkbox" className="check" aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-err` : undefined} {...rest} />
        <span>{children}</span>
      </label>
      {error && (
        <p id={`${id}-err`} className="field-error mt-1 pl-8" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden spam trap */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({ state, children, variant = "gold", className = "" }: { state: SubmitState; children: React.ReactNode; variant?: "gold" | "ink"; className?: string }) {
  const busy = state.status === "submitting";
  return (
    <button type="submit" className={`btn btn-${variant} ${className}`} disabled={busy} aria-busy={busy}>
      {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {busy ? "Sending…" : children}
    </button>
  );
}

/**
 * Honest result messaging. "demo" explicitly states nothing was sent.
 */
export function FormResult({ state, sentTitle = "Message received", sentBody, onReset }: { state: SubmitState; sentTitle?: string; sentBody?: string; onReset?: () => void }) {
  if (state.status === "sent") {
    return (
      <div role="status" className="frame p-6 text-center">
        <Check className="mx-auto h-8 w-8 text-candle" aria-hidden="true" />
        <p className="title mt-3 text-2xl">{sentTitle}</p>
        <p className="mt-2 opacity-80">{sentBody ?? "Thank you. A member of the Goblintown team will be in touch."}</p>
      </div>
    );
  }
  if (state.status === "demo") {
    return (
      <div role="status" className="border border-candle/50 bg-candle/[0.08] p-6">
        <p className="eyebrow !text-candle">Demonstration mode</p>
        <p className="title mt-2 text-xl">This form is not yet connected</p>
        <p className="mt-2 opacity-85">
          Your details were checked but <strong>have not been sent or stored</strong> — the website&rsquo;s enquiry service hasn&rsquo;t been switched on yet. Please email{" "}
          <a className="link-gold" href={`mailto:${site.email}`}>
            {site.email}
          </a>{" "}
          in the meantime.
        </p>
        {onReset && (
          <button type="button" onClick={onReset} className="link-gold mt-4 text-sm">
            Return to the form
          </button>
        )}
      </div>
    );
  }
  if (state.status === "error") {
    return (
      <p role="alert" className="field-error">
        {state.message}
      </p>
    );
  }
  return null;
}
