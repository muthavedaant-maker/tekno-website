import { conditions } from "@/lib/schema";

export type Row = { id: string; manufacturer: string; part: string; quantity: string; condition: string; targetPrice: string };
export type Draft = { name: string; company: string; email: string; phone: string; items: Row[] };

let n = 0;
export const newRow = (r: Partial<Row> = {}): Row => ({ manufacturer: "", part: "", quantity: "", condition: conditions[0], targetPrice: "", ...r, id: `r${n++}` });
export const blankDraft = (): Draft => ({ name: "", company: "", email: "", phone: "", items: [newRow()] });

const KEY = "tekno-rfq";

/** Picks up what the buyer typed earlier in this tab, plus the brand they came from. */
export function readDraft(from: string | null): Draft {
  const draft = blankDraft();
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Partial<Draft> | null;
    if (saved) Object.assign(draft, saved, { items: (saved.items?.length ? saved.items : [{}]).map((r) => newRow(r)) });
  } catch {}
  const brand = from?.slice(0, 120);
  if (brand && !draft.items.some((r) => r.manufacturer === brand)) {
    const empty = draft.items.findIndex((r) => !touched(r));
    if (empty >= 0) draft.items[empty] = { ...draft.items[empty], manufacturer: brand };
    else draft.items.push(newRow({ manufacturer: brand }));
  }
  return draft;
}

export function writeDraft(d: Draft | null) {
  try {
    if (d) sessionStorage.setItem(KEY, JSON.stringify(d));
    else sessionStorage.removeItem(KEY);
  } catch {}
}

const touched = (r: Row) => [r.manufacturer, r.part, r.quantity, r.targetPrice].some((v) => v.trim());

/** Rows left blank are not sent, unless the whole form is blank. */
export const sentRows = (d: Draft) => (d.items.some(touched) ? d.items.filter(touched) : d.items.slice(0, 1));

export const toPayload = (d: Draft) => ({ ...d, form: "rfq", items: sentRows(d).map(({ id, ...r }) => (void id, r)) });
