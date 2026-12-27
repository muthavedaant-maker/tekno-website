import { site } from "./site.ts";

export type RequestEmail = { href: string; body: string; long: boolean; files: string[] };

const labels: Record<string, string> = {
  name: "Name", company: "Company", email: "Email", phone: "Phone", whatsapp: "WhatsApp", website: "Website", country: "Country",
  destination: "Delivery destination", location: "Stock location", neededBy: "Needed by", substitutes: "Substitutes acceptable",
  currency: "Quote currency", customerType: "Customer type", endUse: "End user and use", notes: "Notes",
};
const itemLabels: Record<string, string> = { condition: "condition", targetPrice: "target unit price", askingPrice: "asking price per unit", warranty: "warranty", available: "available from" };

// Some email apps cut off or ignore longer links.
const MAX_LINK = 1900;

/** Turns a checked form into an email the visitor sends themselves. */
export function requestEmail(data: Record<string, unknown>, files: string[]): RequestEmail {
  const items = (data.items as Record<string, unknown>[]).map((item, i) => {
    const extra = Object.entries(itemLabels).filter(([k]) => item[k]).map(([k, label]) => `${label}: ${item[k]}`);
    return `${i + 1}. ${item.quantity} x ${[item.manufacturer, item.part].filter(Boolean).join(" ")}${extra.length ? ` (${extra.join(", ")})` : ""}`;
  });
  const details = Object.entries(labels).filter(([k]) => data[k]).map(([k, label]) => `${label}: ${data[k]}`);
  const body = [...(items.length ? ["Items", ...items, ""] : []), ...details, ...(files.length ? ["", `Attached: ${files.join(", ")}`] : [])].join("\n");
  const subject = `${data.form === "inventory" ? "Inventory offer" : "Quote request"} from ${data.company}`;
  const link = (text: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replace(/\n/g, "\r\n"))}`;
  const long = link(body).length > MAX_LINK;
  return { href: link(long ? "Paste your request here." : body), body, long, files };
}
