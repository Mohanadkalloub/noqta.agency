"use client";

import { useActionState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { sendContact, type ContactState } from "./actions";

type Props = {
  locale: Locale;
  t: Dictionary["contactPage"]["form"];
  services: { id: string; title: string }[];
};

const inputClass =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-paper placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none aria-invalid:border-red-500";

export function ContactForm({ locale, t, services }: Props) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-2xl border border-accent/50 bg-surface p-10">
        <span className="size-4 rounded-full bg-accent" aria-hidden />
        <p className="text-xl font-medium">{state.message}</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const err = state.errors ?? {};

  return (
    <form action={action} noValidate className="grid gap-5 rounded-2xl border border-line bg-surface/50 p-6 sm:grid-cols-2 sm:p-8">
      <input type="hidden" name="locale" value={locale} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <Field label={t.name} error={err.name} id="name">
        <input id="name" name="name" autoComplete="name" defaultValue={v.name} aria-invalid={!!err.name} className={inputClass} />
      </Field>
      <Field label={t.email} error={err.email} id="email">
        <input id="email" name="email" type="email" dir="ltr" autoComplete="email" defaultValue={v.email} aria-invalid={!!err.email} className={`${inputClass} text-start`} />
      </Field>
      <Field label={t.company} id="company" className="sm:col-span-2">
        <input id="company" name="company" autoComplete="organization" defaultValue={v.company} className={inputClass} />
      </Field>
      <Field label={t.service} id="service">
        <select id="service" name="service" defaultValue={v.service ?? ""} className={inputClass}>
          <option value="">{t.servicePlaceholder}</option>
          {services.map((s) => (
            <option key={s.id} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value={t.collabOption}>{t.collabOption}</option>
        </select>
      </Field>
      <Field label={t.budget} id="budget">
        <select id="budget" name="budget" defaultValue={v.budget ?? ""} className={inputClass}>
          <option value="">{t.budgetPlaceholder}</option>
          {t.budgets.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </Field>
      <Field label={t.message} error={err.message} id="message" className="sm:col-span-2">
        <textarea id="message" name="message" rows={6} defaultValue={v.message} aria-invalid={!!err.message} className={`${inputClass} resize-y`} />
      </Field>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400 sm:col-span-2">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3.5 font-semibold text-night transition-colors hover:bg-accent-soft disabled:opacity-60 sm:col-span-2 sm:justify-self-start"
      >
        {pending ? t.sending : t.submit}
      </button>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  className = "",
  children,
}: {
  label: string;
  id: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}
