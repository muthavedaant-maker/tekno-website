import "server-only";
import { site } from "@/lib/site";
import type { InventoryPayload, RfqPayload } from "@/lib/schema";

const esc = (v: unknown) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const label = (k: string) => k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

async function email(to: string, subject: string, html: string, replyTo: string, idempotency: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json", "idempotency-key": idempotency },
    body: JSON.stringify({ from: process.env.EMAIL_FROM, to, subject, html, reply_to: replyTo }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`Resend answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

const cell = "padding:6px 12px 6px 0;text-align:left;vertical-align:top;border-bottom:1px solid #e8d9c9";

export function summary(payload: RfqPayload | InventoryPayload) {
  const { items, form, ...rest } = payload;
  void form;
  const details = Object.entries(rest).filter(([, v]) => v).map(([k, v]) => `<tr><th style="${cell}">${label(k)}</th><td style="${cell}">${esc(v)}</td></tr>`).join("");
  const keys = [...new Set(items.flatMap((i) => Object.entries(i).filter(([, v]) => v).map(([k]) => k)))];
  const rows = items.map((i) => `<tr>${keys.map((k) => `<td style="${cell}">${esc((i as Record<string, unknown>)[k] ?? "")}</td>`).join("")}</tr>`).join("");
  return `<table>${details}</table>${items.length ? `<h3>Items</h3><table><tr>${keys.map((k) => `<th style="${cell}">${label(k)}</th>`).join("")}</tr>${rows}</table>` : ""}`;
}

/** Runs after the record is saved. A failure here is logged and never loses the request. */
export async function notify(reference: string, payload: RfqPayload | InventoryPayload, fileCount: number) {
  const seller = payload.form === "inventory";
  const sales = process.env.SALES_EMAIL ?? site.email;
  const jobs: [string, Promise<unknown>][] = [];
  if (process.env.RESEND_API_KEY && process.env.EMAIL_FROM) {
    jobs.push(["sales email", email(sales, `${reference}: ${payload.company}${seller ? " inventory" : ""}`, `<h2>${reference}</h2>${summary(payload)}<p>${fileCount} file(s) attached to the record.</p>`, payload.email, `${reference}-sales`)]);
    jobs.push(["confirmation email", email(payload.email, `We received your request ${reference}`,
      `<p>Hello ${esc(payload.name)},</p><p>Thank you. We received your request <strong>${reference}</strong>. A Tekno representative will contact you about pricing, availability and next steps.</p>${summary(payload)}<p>Reply to this email if anything needs to change.</p><p>${site.name}<br>${site.phone}</p>`, sales, `${reference}-buyer`)]);
  }
  if (process.env.CRM_WEBHOOK_URL) {
    jobs.push(["CRM webhook", fetch(process.env.CRM_WEBHOOK_URL, {
      method: "POST",
      headers: { "content-type": "application/json", ...(process.env.CRM_WEBHOOK_SECRET ? { authorization: `Bearer ${process.env.CRM_WEBHOOK_SECRET}` } : {}) },
      body: JSON.stringify({ reference, list: seller ? "inventory" : "rfq", status: "new", ...payload, fileCount }),
      signal: AbortSignal.timeout(15_000),
    }).then((r) => { if (!r.ok) throw new Error(`answered ${r.status}`); })]);
  }
  const results = await Promise.allSettled(jobs.map(([, p]) => p));
  results.forEach((r, i) => { if (r.status === "rejected") console.error(`${reference}: ${jobs[i][0]} failed`, r.reason); });
}
