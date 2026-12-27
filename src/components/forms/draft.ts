import { conditions, customerTypes } from "@/lib/schema";

export type Row = { id: string; manufacturer: string; part: string; quantity: string; condition: string; targetPrice: string };
export type Draft = {
  name: string; company: string; email: string; country: string; destination: string;
  phone: string; whatsapp: string; website: string; customerType: (typeof customerTypes)[number] | "";
  endUse: string; neededBy: string; substitutes: string; currency: string; notes: string; items: Row[];
};

let n = 0;
export const newRow = (r: Partial<Row> = {}): Row => ({ manufacturer: "", part: "", quantity: "", condition: conditions[0], targetPrice: "", ...r, id: `r${n++}` });
export const blankDraft = (): Draft => ({
  name: "", company: "", email: "", country: "", destination: "", phone: "", whatsapp: "", website: "", customerType: "",
  endUse: "", neededBy: "", substitutes: "", currency: "USD", notes: "", items: [newRow()],
});

const KEY = "tekno-rfq-draft";

/** Files cannot go into session storage. They stay in memory while the buyer moves between forms. */
let carried: File[] = [];
export const carriedFiles = () => carried;
export const carryFiles = (f: File[]) => { carried = f; };

export function readDraft(): Draft {
  const draft = blankDraft();
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Partial<Draft> | null;
    if (saved) Object.assign(draft, saved, { items: (saved.items?.length ? saved.items : [{}]).map((r) => newRow(r)) });
  } catch {}
  const asked = new URLSearchParams(window.location.search).get("product")?.slice(0, 200);
  if (asked && !draft.items.some((r) => r.part === asked)) {
    const empty = draft.items.findIndex((r) => !r.part);
    if (empty >= 0) draft.items[empty] = { ...draft.items[empty], part: asked };
    else draft.items.push(newRow({ part: asked }));
  }
  return draft;
}

export function writeDraft(d: Draft | null) {
  try {
    if (d) sessionStorage.setItem(KEY, JSON.stringify(d));
    else sessionStorage.removeItem(KEY);
  } catch {}
}

/** Drops untouched rows and internal ids before sending. */
export const toPayload = (d: Draft, form: "short" | "full") => ({
  ...d,
  form,
  items: d.items.filter((r) => r.part.trim() || r.quantity.trim() || r.manufacturer.trim() || r.targetPrice.trim()).map(({ id, ...r }) => (void id, r)),
});
