"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { matchCondition, parseList } from "@/lib/parse-list";
import { conditions, currencies, customerTypes, rfqSchema } from "@/lib/schema";
import { staticSite } from "@/lib/site";
import { blankDraft, carriedFiles, carryFiles, newRow, readDraft, toPayload, writeDraft, type Draft, type Row } from "./draft";
import { Area, Cross, EmailHandoff, ErrorSummary, Files, Select, Success, Text, Trap, Turnstile } from "./parts";
import { formTarget, useHydrated, useIntake } from "./useIntake";

export function RfqForm() {
  const ready = useHydrated();
  return <Form key={ready ? "live" : "static"} start={ready ? readDraft : blankDraft} live={ready} />;
}

function Form({ start, live }: { start: () => Draft; live: boolean }) {
  const [d, setD] = useState(start);
  const [files, setFiles] = useState<File[]>(live ? carriedFiles : []);
  const [paste, setPaste] = useState("");
  const [note, setNote] = useState("");
  const f = useIntake({ endpoint: "/api/rfq", schema: rfqSchema, onSaved: () => { writeDraft(null); carryFiles([]); setD(blankDraft()); setFiles([]); setNote(""); } });
  useEffect(() => { if (live) { writeDraft(d); carryFiles(files); } }, [d, files, live]);

  if (f.email) return <EmailHandoff email={f.email} onEdit={f.edit} />;
  if (f.done) return <Success reference={f.done.reference} onReset={f.reset} />;
  const set = (k: keyof Draft) => (e: { target: { value: string } }) => setD((x) => ({ ...x, [k]: e.target.value }));
  const pick = (k: keyof Draft) => (v: string) => setD((x) => ({ ...x, [k]: v }));
  const setRow = (id: string, patch: Partial<Row>) => setD((x) => ({ ...x, items: x.items.map((r) => (r.id === id ? { ...r, ...patch } : r)) }));

  function addList(text: string) {
    const rows = parseList(text).map((r) => newRow({ manufacturer: r.manufacturer, part: r.part, quantity: r.quantity, targetPrice: r.price, condition: matchCondition(r.condition, conditions) }));
    if (!rows.length) return setNote("We could not find any products in that text. Put one product on each line.");
    setD((x) => ({ ...x, items: [...x.items.filter((r) => r.part.trim()), ...rows] }));
    const missing = rows.filter((r) => !r.quantity).length;
    setNote(`Added ${rows.length} ${rows.length === 1 ? "item" : "items"}.${missing ? ` ${missing} still ${missing === 1 ? "needs" : "need"} a quantity.` : ""}`);
    setPaste("");
  }

  // Rows left blank are not sent, so point each error back at the row the buyer sees.
  const sent = d.items.filter((r) => r.part.trim() || r.quantity.trim() || r.manufacturer.trim() || r.targetPrice.trim());
  const rowError = (r: Row, i: number, k: string) => f.errors[`items.${sent.length ? sent.indexOf(r) : i}.${k}`];
  const heading = "mb-6 text-[1.75rem] text-ox";

  return (
    <form noValidate {...formTarget("/api/rfq")} onSubmit={(e) => f.submit(e, toPayload(d, "full"), files)} className="space-y-14">
      <ErrorSummary message={f.message} count={Object.keys(f.errors).length} />

      <section aria-labelledby="rfq-items">
        <h2 id="rfq-items" className={heading}>What do you need?</h2>
        <details className="group mb-6 rounded-[1.75rem] bg-blush/70 px-5 sm:px-6">
          <summary className="flex min-h-15 list-none items-center justify-between gap-4 font-semibold text-ox [&::-webkit-details-marker]:hidden">
            Already have a list? Paste it here
            <svg aria-hidden width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 transition-transform group-open:rotate-180"><path d="m2 2 6 6 6-6" /></svg>
          </summary>
          <div className="pb-6">
            <Area label="Purchasing list" name="paste" value={paste} onChange={setPaste} placeholder={"100 RTX 5080\n100 RTX 5070 Ti\n19 Samsung PM9A3 15.36TB"} hint="One product per line, or cells copied from a spreadsheet." />
            <button type="button" disabled={!paste.trim()} onClick={() => addList(paste)} className="btn btn-soft mt-4 disabled:!cursor-default">Add to my request</button>
          </div>
        </details>
        <p role="status" className={note ? "mb-5 font-semibold text-ember" : "sr-only"}>{note}</p>

        <ol className="space-y-4">
          {d.items.map((r, i) => (
            <li key={r.id}>
              <fieldset className="relative rounded-[2rem] bg-sand p-5 sm:p-6">
                <legend className="sr-only">Item {i + 1}</legend>
                <div className="grid gap-4 sm:grid-cols-6">
                  <Text className="sm:col-span-2" label="Manufacturer" name={`items.${i}.manufacturer`} value={r.manufacturer} onChange={(e) => setRow(r.id, { manufacturer: e.target.value })} />
                  <Text className="sm:col-span-3" label="Model or part number" name={`items.${sent.length ? sent.indexOf(r) : i}.part`} required value={r.part} onChange={(e) => setRow(r.id, { part: e.target.value })} error={rowError(r, i, "part")} />
                  <Text className="sm:col-span-1" label="Quantity" name={`items.${sent.length ? sent.indexOf(r) : i}.quantity`} required inputMode="numeric" value={r.quantity} onChange={(e) => setRow(r.id, { quantity: e.target.value })} error={rowError(r, i, "quantity")} />
                  <Select className="sm:col-span-3" label="Condition" name={`items.${i}.condition`} required options={conditions} value={r.condition} onChange={(v) => setRow(r.id, { condition: v })} />
                  <Text className="sm:col-span-3" label="Target unit price" name={`items.${i}.targetPrice`} inputMode="decimal" value={r.targetPrice} onChange={(e) => setRow(r.id, { targetPrice: e.target.value })} error={rowError(r, i, "targetPrice")} />
                </div>
                {d.items.length > 1 && (
                  <button type="button" onClick={() => setD((x) => ({ ...x, items: x.items.filter((q) => q.id !== r.id) }))} className="mt-3 flex min-h-11 items-center gap-2 font-semibold text-muted hover:text-ember"><Cross /> Remove item {i + 1}</button>
                )}
              </fieldset>
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => setD((x) => ({ ...x, items: [...x.items, newRow()] }))} className="btn btn-soft mt-5">Add another item</button>
        <div className="mt-6">
          <Files label="Or attach your list" hint="Excel, CSV, PDF or images, up to 4 MB in total. CSV files fill the rows for you." files={files} onChange={setFiles} onText={addList} error={f.errors.files} />
        </div>
      </section>

      <section aria-labelledby="rfq-delivery">
        <h2 id="rfq-delivery" className={heading}>Delivery and requirements</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Text className="sm:col-span-2" label="Delivery destination" name="destination" required placeholder="City and country" value={d.destination} onChange={set("destination")} error={f.errors.destination} />
          <Text label="Required delivery date" name="neededBy" type="date" value={d.neededBy} onChange={set("neededBy")} error={f.errors.neededBy} />
          <Select label="Are substitutes acceptable?" name="substitutes" blank="Choose" options={["Yes", "No", "Ask me first"]} value={d.substitutes} onChange={pick("substitutes")} />
          <Select label="Quote currency" name="currency" required options={currencies} value={d.currency} onChange={pick("currency")} />
          <Select label="Customer type" name="customerType" blank="Choose" options={customerTypes} value={d.customerType} onChange={pick("customerType")} />
          <Area className="sm:col-span-2" label="Intended end user and use" name="endUse" value={d.endUse} onChange={pick("endUse")} error={f.errors.endUse} hint="Helps us check export requirements early, especially for advanced GPUs and servers." />
          <Area className="sm:col-span-2" label="Extra specifications or notes" name="notes" value={d.notes} onChange={pick("notes")} error={f.errors.notes} />
        </div>
      </section>

      <section aria-labelledby="rfq-contact">
        <h2 id="rfq-contact" className={heading}>Where should we send the quote?</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Text label="Name" name="name" required autoComplete="name" value={d.name} onChange={set("name")} error={f.errors.name} />
          <Text label="Company" name="company" required autoComplete="organization" value={d.company} onChange={set("company")} error={f.errors.company} />
          <Text label="Business email" name="email" type="email" required autoComplete="email" value={d.email} onChange={set("email")} error={f.errors.email} />
          <Text label="Country" name="country" required autoComplete="country-name" value={d.country} onChange={set("country")} error={f.errors.country} />
          <Text label="Phone" name="phone" type="tel" autoComplete="tel" value={d.phone} onChange={set("phone")} error={f.errors.phone} />
          <Text label="WhatsApp" name="whatsapp" type="tel" value={d.whatsapp} onChange={set("whatsapp")} error={f.errors.whatsapp} />
          <Text className="sm:col-span-2" label="Company website" name="website" inputMode="url" autoComplete="url" value={d.website} onChange={set("website")} error={f.errors.website} />
        </div>
      </section>

      <div className="space-y-5">
        <Trap />
        <Turnstile attempt={f.attempt} />
        <button type="submit" disabled={f.sending} className="btn btn-primary !min-h-15 !px-9 text-lg">{f.sending ? "Sending" : staticSite ? "Continue by email" : "Send my request"}</button>
        <p className="max-w-xl text-[0.95rem] text-muted">We use these details only to answer your request, and access to your files is restricted. See our <Link href="/privacy" className="underline underline-offset-4 hover:text-ember">privacy policy</Link>.</p>
      </div>
    </form>
  );
}
