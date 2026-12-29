"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { conditions, rfqSchema } from "@/lib/schema";
import { staticSite } from "@/lib/site";
import { blankDraft, newRow, readDraft, sentRows, toPayload, writeDraft, type Draft, type Row } from "./draft";
import { Cross, EmailHandoff, ErrorSummary, Select, Success, Text, Trap, Turnstile } from "./parts";
import { formTarget, useHydrated, useIntake } from "./useIntake";

/** `compact` is the homepage version: smaller headings on the sand background */
export function RfqForm({ compact = false }: { compact?: boolean }) {
  // The page is built ahead of time, so the address and the saved entries are only known in the browser.
  return (
    <Suspense fallback={<Form start={blankDraft} live={false} compact={compact} />}>
      <SavedForm compact={compact} />
    </Suspense>
  );
}

function SavedForm({ compact }: { compact: boolean }) {
  const ready = useHydrated();
  const brand = useSearchParams().get("brand");
  return <Form key={ready ? "live" : "static"} start={ready ? () => readDraft(brand) : blankDraft} live={ready} compact={compact} />;
}

function Form({ start, live, compact }: { start: () => Draft; live: boolean; compact: boolean }) {
  const [d, setD] = useState(start);
  const f = useIntake({ endpoint: "/api/rfq", schema: rfqSchema, onSaved: () => { writeDraft(null); setD(blankDraft()); } });
  useEffect(() => { if (live) writeDraft(d); }, [d, live]);

  if (f.email) return <EmailHandoff email={f.email} onEdit={f.edit} />;
  if (f.done) return <Success reference={f.done.reference} onReset={f.reset} />;
  const set = (k: keyof Draft) => (e: { target: { value: string } }) => setD((x) => ({ ...x, [k]: e.target.value }));
  const setRow = (id: string, patch: Partial<Row>) => setD((x) => ({ ...x, items: x.items.map((r) => (r.id === id ? { ...r, ...patch } : r)) }));

  const sent = sentRows(d);
  const at = (r: Row, k: string) => `items.${sent.includes(r) ? sent.indexOf(r) : r.id}.${k}`;
  const Heading = compact ? "h3" : "h2";
  const heading = `mb-6 text-ox ${compact ? "text-[1.45rem]" : "text-[1.75rem]"}`;

  return (
    <form noValidate {...formTarget("/api/rfq")} onSubmit={(e) => f.submit(e, toPayload(d), [])} className={compact ? "space-y-10" : "space-y-14"}>
      <ErrorSummary message={f.message} count={Object.keys(f.errors).length} />

      <section aria-labelledby="rfq-items">
        <Heading id="rfq-items" className={heading}>What do you need?</Heading>
        <ol className="space-y-4">
          {d.items.map((r, i) => (
            <li key={r.id}>
              <fieldset className={`relative rounded-[2rem] p-5 sm:p-6 ${compact ? "bg-paper" : "bg-sand"}`}>
                <legend className="sr-only">Item {i + 1}</legend>
                <div className="grid gap-4 sm:grid-cols-6">
                  <Text className="sm:col-span-3" label="Manufacturer" name={at(r, "manufacturer")} required value={r.manufacturer} onChange={(e) => setRow(r.id, { manufacturer: e.target.value })} error={f.errors[at(r, "manufacturer")]} />
                  <Text className="sm:col-span-3" label="Model number" name={at(r, "part")} required value={r.part} onChange={(e) => setRow(r.id, { part: e.target.value })} error={f.errors[at(r, "part")]} />
                  <Text className="sm:col-span-1" label="Quantity" name={at(r, "quantity")} required inputMode="numeric" value={r.quantity} onChange={(e) => setRow(r.id, { quantity: e.target.value })} error={f.errors[at(r, "quantity")]} />
                  <Select className="sm:col-span-3" label="Condition" name={at(r, "condition")} required options={conditions} value={r.condition} onChange={(v) => setRow(r.id, { condition: v })} />
                  <Text className="sm:col-span-2" label="Target price" name={at(r, "targetPrice")} inputMode="decimal" placeholder="USD per unit" value={r.targetPrice} onChange={(e) => setRow(r.id, { targetPrice: e.target.value })} error={f.errors[at(r, "targetPrice")]} />
                </div>
                {d.items.length > 1 && (
                  <button type="button" onClick={() => setD((x) => ({ ...x, items: x.items.filter((q) => q.id !== r.id) }))} className="mt-3 flex min-h-11 items-center gap-2 font-semibold text-muted hover:text-ember"><Cross /> Remove item {i + 1}</button>
                )}
              </fieldset>
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => setD((x) => ({ ...x, items: [...x.items, newRow()] }))} className="btn btn-soft mt-5">Add another item</button>
      </section>

      <section aria-labelledby="rfq-contact">
        <Heading id="rfq-contact" className={heading}>Where should we send the quote?</Heading>
        <div className="grid gap-5 sm:grid-cols-2">
          <Text label="Name" name="name" required autoComplete="name" value={d.name} onChange={set("name")} error={f.errors.name} />
          <Text label="Company" name="company" required autoComplete="organization" value={d.company} onChange={set("company")} error={f.errors.company} />
          <Text label="Business email" name="email" type="email" required autoComplete="email" value={d.email} onChange={set("email")} error={f.errors.email} />
          <Text label="Phone" name="phone" type="tel" autoComplete="tel" value={d.phone} onChange={set("phone")} error={f.errors.phone} />
        </div>
      </section>

      <div className="space-y-5">
        <Trap />
        <Turnstile attempt={f.attempt} />
        <button type="submit" disabled={f.sending} className="btn btn-primary !min-h-15 !px-9 text-lg">{f.sending ? "Sending" : staticSite ? "Continue by email" : "Send my request"}</button>
        <p className="max-w-xl text-[0.95rem] text-muted">We use these details only to answer your request. See our <Link href="/privacy" className="underline underline-offset-4 hover:text-ember">privacy policy</Link>.</p>
      </div>
    </form>
  );
}
