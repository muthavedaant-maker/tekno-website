"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { rfqSchema } from "@/lib/schema";
import { staticSite } from "@/lib/site";
import { blankDraft, carriedFiles, carryFiles, newRow, readDraft, toPayload, writeDraft, type Draft } from "./draft";
import { Area, EmailHandoff, ErrorSummary, Files, Success, Text, Trap, Turnstile } from "./parts";
import { formTarget, useHydrated, useIntake } from "./useIntake";

export function QuickQuote() {
  const ready = useHydrated();
  return <Form key={ready ? "live" : "static"} start={ready ? readDraft : blankDraft} live={ready} />;
}

function Form({ start, live }: { start: () => Draft; live: boolean }) {
  const [d, setD] = useState(start);
  const [files, setFiles] = useState<File[]>(live ? carriedFiles : []);
  const f = useIntake({ endpoint: "/api/rfq", schema: rfqSchema, onSaved: () => { writeDraft(null); carryFiles([]); setD(blankDraft()); setFiles([]); } });
  useEffect(() => { if (live) { writeDraft(d); carryFiles(files); } }, [d, files, live]);

  if (f.email) return <EmailHandoff email={f.email} onEdit={f.edit} />;
  if (f.done) return <Success reference={f.done.reference} onReset={f.reset} />;
  const set = (k: keyof Draft) => (e: { target: { value: string } }) => setD({ ...d, [k]: e.target.value });
  const first = d.items[0];
  const setFirst = (patch: object) => setD({ ...d, items: [{ ...first, ...patch }, ...d.items.slice(1)] });

  return (
    <form noValidate {...formTarget("/api/rfq")} onSubmit={(e) => f.submit(e, toPayload(d, "short"), files)} className="space-y-5">
      <ErrorSummary message={f.message} count={Object.keys(f.errors).length} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Text label="Name" name="name" required autoComplete="name" value={d.name} onChange={set("name")} error={f.errors.name} />
        <Text label="Company" name="company" required autoComplete="organization" value={d.company} onChange={set("company")} error={f.errors.company} />
        <Text label="Business email" name="email" type="email" required autoComplete="email" value={d.email} onChange={set("email")} error={f.errors.email} />
        <Text label="Country" name="country" required autoComplete="country-name" value={d.country} onChange={set("country")} error={f.errors.country} />
      </div>
      <div className="grid gap-5 sm:grid-cols-[1fr_9rem]">
        <Text label="Product or part number" name="items.0.part" required value={first.part} placeholder="Example: NVIDIA H200 NVL" onChange={(e) => setFirst({ part: e.target.value })} error={f.errors["items.0.part"]} />
        <Text label="Quantity" name="items.0.quantity" required inputMode="numeric" value={first.quantity} onChange={(e) => setFirst({ quantity: e.target.value })} error={f.errors["items.0.quantity"]} />
      </div>
      {d.items.length > 1 && (
        <p className="rounded-[1.25rem] bg-blush px-5 py-3">
          {d.items.length - 1} more {d.items.length === 2 ? "item" : "items"} from your list will be sent too. <Link href="/request-a-quote" className="tlink">Review the list</Link>{" "}
          <button type="button" className="font-semibold text-muted hover:text-ember" onClick={() => setD({ ...d, items: [first ?? newRow()] })}>Remove them</button>
        </p>
      )}
      <Area label="Notes" name="notes" value={d.notes} onChange={(v) => setD({ ...d, notes: v })} error={f.errors.notes} placeholder="Condition, destination, delivery date, target price" />
      <Files label="Attach a purchasing list" hint="Excel, CSV, PDF or images, up to 4 MB in total" files={files} onChange={setFiles} error={f.errors.files} />
      <Trap />
      <Turnstile attempt={f.attempt} />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" disabled={f.sending} className="btn btn-primary">{f.sending ? "Sending" : staticSite ? "Continue by email" : "Request a Quote"}</button>
        <Link href="/request-a-quote" className="tlink">Add more items in the full form</Link>
      </div>
      <p className="text-[0.92rem] text-muted">We use these details only to answer your request. See our <Link href="/privacy" className="underline underline-offset-4 hover:text-ember">privacy policy</Link>.</p>
    </form>
  );
}
