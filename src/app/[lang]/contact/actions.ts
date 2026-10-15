"use server";

import { en } from "@/i18n/dictionaries/en";
import { ar } from "@/i18n/dictionaries/ar";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: Record<string, string>;
};

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const rawLocale = String(formData.get("locale") ?? "en");
  const t = (rawLocale === "ar" ? ar : en).contactPage.form;

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    company: String(formData.get("company") ?? "").trim(),
    service: String(formData.get("service") ?? ""),
    budget: String(formData.get("budget") ?? ""),
    message: String(formData.get("message") ?? "").trim(),
  };

  // Honeypot: bots fill hidden fields, humans don't
  if (formData.get("website")) return { status: "success", message: t.success };

  const errors: ContactState["errors"] = {};
  if (!values.name) errors.name = t.errors.name;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = t.errors.email;
  if (values.message.length < 10) errors.message = t.errors.message;
  if (Object.keys(errors).length) return { status: "error", errors, values };

  try {
    await deliver(values);
    return { status: "success", message: t.success };
  } catch (err) {
    console.error("Contact form delivery failed:", err);
    return { status: "error", message: t.error, values };
  }
}

/**
 * Sends the enquiry via Resend (https://resend.com) when RESEND_API_KEY and
 * CONTACT_TO_EMAIL are set. Otherwise it just logs, so the form works locally.
 */
async function deliver(values: Record<string, string>) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    console.log("New contact enquiry (email not configured):", values);
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Noqta Website <onboarding@resend.dev>",
      to,
      reply_to: values.email,
      subject: `New enquiry from ${values.name}`,
      text: Object.entries(values)
        .map(([key, value]) => `${key}: ${value || "-"}`)
        .join("\n"),
    }),
  });

  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
}
