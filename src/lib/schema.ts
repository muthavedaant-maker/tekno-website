import { z } from "zod";

export const conditions = ["Any acceptable condition", "Factory sealed", "New open box", "Used", "Refurbished"] as const;
export const stockConditions = ["Factory sealed", "New open box", "Used", "Refurbished", "Decommissioned", "Mixed"] as const;

const text = (max = 200) => z.string().trim().max(max, `Keep this under ${max} characters.`);
const need = (msg: string, max = 200) => text(max).min(1, msg);
const optional = (max = 200) => text(max).optional().default("");
const quantity = z.coerce.number({ error: "Enter a whole number." }).int("Enter a whole number.").min(1, "Enter at least 1.").max(10_000_000, "Enter a smaller number.");
const price = z.string().trim().max(30).regex(/^$|^[\d.,\s$€£₹]+$/, "Use numbers only.").optional().default("");
const date = z.string().regex(/^$|^\d{4}-\d{2}-\d{2}$/, "Choose a date.").optional().default("");

const contact = {
  name: need("Enter your name.", 120),
  company: need("Enter your company name.", 160),
  email: z.email("Enter a valid business email.").max(200),
};

export const rfqSchema = z.object({
  form: z.literal("rfq"),
  ...contact,
  phone: optional(40),
  items: z.array(z.object({
    manufacturer: need("Enter the manufacturer.", 120),
    part: need("Enter the model number.", 240),
    quantity,
    condition: z.enum(conditions).default(conditions[0]),
    targetPrice: price,
  })).min(1, "Add at least one item.").max(300, "Email us lists over 300 lines."),
});

export const inventorySchema = z.object({
  form: z.literal("inventory"),
  ...contact,
  country: need("Enter your country.", 80),
  phone: need("Enter a phone number.", 40),
  website: optional(200),
  location: need("Enter where the stock is.", 200),
  notes: optional(4000),
  items: z.array(z.object({
    manufacturer: optional(120),
    part: need("Enter a model or part number.", 240),
    quantity,
    condition: z.enum(stockConditions).default(stockConditions[0]),
    askingPrice: price,
    warranty: optional(160),
    available: date,
  })).max(300, "Send lists over 300 lines as a file."),
});

export type RfqPayload = z.infer<typeof rfqSchema>;
export type InventoryPayload = z.infer<typeof inventorySchema>;

/** `items.0.part` style keys, one message each */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) out[issue.path.join(".")] ??= issue.message;
  return out;
}
