"use client";
import Link from "next/link";
import { useState } from "react";
import { matchCondition, parseList } from "@/lib/parse-list";
import { inventorySchema, stockConditions } from "@/lib/schema";
import { staticSite } from "@/lib/site";
import { Area, Cross, EmailHandoff, ErrorSummary, Files, Select, Success, Text, Trap, Turnstile } from "./parts";
import { formTarget, useIntake } from "./useIntake";

type Row = { id: number; manufacturer: string; part: string; quantity: string; condition: string; askingPrice: string; warranty: string; available: string };
let n = 0;
const newRow = (r: Partial<Row> = {}): Row => ({ manufacturer: "", part: "", quantity: "", condition: stockConditions[0], askingPrice: "", warranty: "", available: "", ...r, id: n++ });
const blank = { name: "", company: "", email: "", country: "", phone: "", website: "", location: "", notes: "" };
const touched = (r: Row) => [r.part, r.quantity, r.manufacturer, r.askingPrice, r.warranty].some((v) => v.trim());

export function SellForm() {
  const [d, setD] = useState(blank);
  const [rows, setRows] = useState<Row[]>(() => [newRow()]);
  const [files, setFiles] = useState<File[]>([]);
  const [note, setNote] = useState("");
  const f = useIntake({ endpoint: "/api/inventory", schema: inventorySchema, onSaved: () => { setD(blank); setRows([newRow()]); setFiles([]); setNote(""); } });
  if (f.email) return <EmailHandoff email={f.email} onEdit={f.edit} />;
  if (f.done) return <Success seller reference={f.done.reference} onReset={f.reset} />;

  const set = (k: keyof typeof blank) => (e: { target: { value: string } }) => setD((x) => ({ ...x, [k]: e.target.value }));
  const setRow = (id: number, patch: Partial<Row>) => setRows((x) => x.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const sent = rows.filter(touched);
  const at = (r: Row, i: number, k: string) => `items.${sent.length ? sent.indexOf(r) : i}.${k}`;
  const addList = (text: string) => {
    const add = parseList(text).map((r) => newRow({ manufacturer: r.manufacturer, part: r.part, quantity: r.quantity, askingPrice: r.price, condition: matchCondition(r.condition, stockConditions) }));
    if (!add.length) return;
    setRows((x) => [...x.filter((r) => r.part.trim()), ...add]);
    setNote(`Added ${add.length} ${add.length === 1 ? "item" : "items"} from your file.`);
  };
  const heading = "mb-6 text-[1.75rem] text-ox";

  return (
    <form noValidate {...formTarget("/api/inventory")} onSubmit={(e) => f.submit(e, { ...d, form: "inventory", items: sent.map(({ id, ...r }) => (void id, r)) } as { items: unknown[] }, files)} className="space-y-14">
      <ErrorSummary message={f.message} count={Object.keys(f.errors).length} />
      <section aria-labelledby="sell-items">
        <h2 id="sell-items" className={heading}>What do you have?</h2>
        <Files label="Attach your inventory list, photos or documents" hint="Excel, CSV, PDF or images, up to 4 MB in total. CSV files fill the rows for you." files={files} onChange={setFiles} onText={addList} error={f.errors.files} />
        <p role="status" className={note ? "mt-4 font-semibold text-ember" : "sr-only"}>{note}</p>
        <ol className="mt-6 space-y-4">
          {rows.map((r, i) => (
            <li key={r.id}>
              <fieldset className="rounded-[2rem] bg-sand p-5 sm:p-6">
                <legend className="sr-only">Item {i + 1}</legend>
                <div className="grid gap-4 sm:grid-cols-6">
                  <Text className="sm:col-span-2" label="Manufacturer" name={at(r, i, "manufacturer")} value={r.manufacturer} onChange={(e) => setRow(r.id, { manufacturer: e.target.value })} />
                  <Text className="sm:col-span-3" label="Model or part number" name={at(r, i, "part")} required value={r.part} onChange={(e) => setRow(r.id, { part: e.target.value })} error={f.errors[at(r, i, "part")]} />
                  <Text label="Quantity" name={at(r, i, "quantity")} required inputMode="numeric" value={r.quantity} onChange={(e) => setRow(r.id, { quantity: e.target.value })} error={f.errors[at(r, i, "quantity")]} />
                  <Select className="sm:col-span-3" label="Condition" name={at(r, i, "condition")} required options={stockConditions} value={r.condition} onChange={(v) => setRow(r.id, { condition: v })} />
                  <Text className="sm:col-span-3" label="Asking price per unit" name={at(r, i, "askingPrice")} inputMode="decimal" value={r.askingPrice} onChange={(e) => setRow(r.id, { askingPrice: e.target.value })} error={f.errors[at(r, i, "askingPrice")]} />
                  <Text className="sm:col-span-3" label="Remaining warranty" name={at(r, i, "warranty")} value={r.warranty} onChange={(e) => setRow(r.id, { warranty: e.target.value })} />
                  <Text className="sm:col-span-3" label="Available from" name={at(r, i, "available")} type="date" value={r.available} onChange={(e) => setRow(r.id, { available: e.target.value })} />
                </div>
                {rows.length > 1 && <button type="button" onClick={() => setRows(rows.filter((q) => q.id !== r.id))} className="mt-3 flex min-h-11 items-center gap-2 font-semibold text-muted hover:text-ember"><Cross /> Remove item {i + 1}</button>}
              </fieldset>
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => setRows([...rows, newRow()])} className="btn btn-soft mt-5">Add another item</button>
      </section>
      <section aria-labelledby="sell-contact">
        <h2 id="sell-contact" className={heading}>Who should we call?</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Text label="Contact name" name="name" required autoComplete="name" value={d.name} onChange={set("name")} error={f.errors.name} />
          <Text label="Company" name="company" required autoComplete="organization" value={d.company} onChange={set("company")} error={f.errors.company} />
          <Text label="Business email" name="email" type="email" required autoComplete="email" value={d.email} onChange={set("email")} error={f.errors.email} />
          <Text label="Phone" name="phone" type="tel" required autoComplete="tel" value={d.phone} onChange={set("phone")} error={f.errors.phone} />
          <Text label="Country" name="country" required autoComplete="country-name" value={d.country} onChange={set("country")} error={f.errors.country} />
          <Text label="Stock location" name="location" required placeholder="City and country" value={d.location} onChange={set("location")} error={f.errors.location} />
          <Text className="sm:col-span-2" label="Company website" name="website" inputMode="url" autoComplete="url" value={d.website} onChange={set("website")} error={f.errors.website} />
          <Area className="sm:col-span-2" label="Anything else we should know?" name="notes" value={d.notes} onChange={(v) => setD((x) => ({ ...x, notes: v }))} error={f.errors.notes} />
        </div>
      </section>
      <div className="space-y-5">
        <Trap />
        <Turnstile attempt={f.attempt} />
        <button type="submit" disabled={f.sending} className="btn btn-primary !min-h-15 !px-9 text-lg">{f.sending ? "Sending" : staticSite ? "Continue by email" : "Submit your inventory"}</button>
        <p className="max-w-xl text-[0.95rem] text-muted">Your list goes to our purchasing team only, and access to your files is restricted. See our <Link href="/privacy" className="underline underline-offset-4 hover:text-ember">privacy policy</Link>.</p>
      </div>
    </form>
  );
}
