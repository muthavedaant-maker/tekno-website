"use client";
import { useEffect, useId, useRef, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { ACCEPT, checkFiles } from "@/lib/files";
import type { RequestEmail } from "@/lib/request-email";
import { site } from "@/lib/site";

type Common = { label: string; name: string; error?: string; hint?: string; required?: boolean; className?: string };
const ids = (id: string, error?: string, hint?: string) => [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

export function Shell({ id, label, error, hint, required, className = "", children }: Omit<Common, "name"> & { id: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-semibold text-ox">
        {label}
        {!required && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {hint && <p id={`${id}-hint`} className="mt-1.5 text-[0.92rem] text-muted">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1.5 text-[0.95rem] font-semibold text-[#a3201a]">{error}</p>}
    </div>
  );
}

export function Text({ label, name, error, hint, required, className, ...input }: Common & Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "className">) {
  const id = useId();
  return (
    <Shell {...{ id, label, error, hint, required, className }}>
      <input id={id} name={name} data-field={name} aria-required={required} aria-invalid={Boolean(error)} aria-describedby={ids(id, error, hint)} className="field" {...input} />
    </Shell>
  );
}

export function Select({ label, name, error, hint, required, className, options, blank, value, onChange }: Common & { options: readonly string[]; blank?: string; value: string; onChange: (v: string) => void }) {
  const id = useId();
  return (
    <Shell {...{ id, label, error, hint, required, className }}>
      <select id={id} name={name} data-field={name} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={Boolean(error)} aria-describedby={ids(id, error, hint)} className="field">
        {blank !== undefined && <option value="">{blank}</option>}
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </Shell>
  );
}

export function Area({ label, name, error, hint, required, className, value, onChange, placeholder }: Common & { value: string; onChange: (v: string) => void; placeholder?: string }) {
  const id = useId();
  return (
    <Shell {...{ id, label, error, hint, required, className }}>
      <textarea id={id} name={name} data-field={name} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} aria-invalid={Boolean(error)} aria-describedby={ids(id, error, hint)} className="field" />
    </Shell>
  );
}

const size = (n: number) => (n > 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1e3))} KB`);

export function Files({ label, files, onChange, error, hint, onText }: { label: string; files: File[]; onChange: (f: File[]) => void; error?: string; hint: string; onText?: (text: string) => void }) {
  const id = useId();
  const [over, setOver] = useState(false);
  const [problem, setProblem] = useState("");
  const add = async (list: FileList | null) => {
    if (!list?.length) return;
    const picked = Array.from(list);
    const next = [...files, ...picked.filter((n) => !files.some((f) => f.name === n.name && f.size === n.size))];
    const bad = checkFiles(next);
    setProblem(bad ?? "");
    if (bad) return;
    onChange(next);
    const csv = picked.find((f) => /\.csv$/i.test(f.name));
    if (csv && onText) onText(await csv.text());
  };
  const shown = problem || error;
  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); void add(e.dataTransfer.files); }}
        className={`relative flex min-h-24 items-center gap-4 rounded-[1.75rem] border-2 border-dashed px-5 py-4 transition-colors focus-within:border-ember ${over ? "border-ember bg-blush" : "border-[#d3b9a3] bg-[#fffdfa]/60 hover:border-glow"}`}
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-8 shrink-0 text-ember" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15.5V4.5M7.5 8.5c2-.6 3.7-2 4.5-4 .8 2 2.5 3.400 4.5 4M4 15.5c.3 3 1.5 4 8 4s7.7-1 8-4" /></svg>
        <div>
          <label htmlFor={id} className="font-semibold text-ox after:absolute after:inset-0">{label}</label>
          <p id={`${id}-hint`} className="text-[0.92rem] text-muted">{hint}</p>
        </div>
        <input id={id} data-field="files" type="file" multiple accept={ACCEPT} aria-describedby={`${id}-hint${shown ? ` ${id}-error` : ""}`} aria-invalid={Boolean(shown)} onChange={(e) => { void add(e.target.files); e.target.value = ""; }} className="absolute inset-0 cursor-pointer opacity-0" />
      </div>
      {shown && <p id={`${id}-error`} role="alert" className="mt-2 text-[0.95rem] font-semibold text-[#a3201a]">{shown}</p>}
      {files.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {files.map((f, i) => (
            <li key={f.name + f.size} className="flex max-w-full items-center rounded-full bg-blush pl-4 text-[0.95rem]">
              <span className="truncate font-semibold">{f.name}</span><span className="ml-2 shrink-0 text-muted">{size(f.size)}</span>
              <button type="button" onClick={() => { setProblem(""); onChange(files.filter((_, j) => j !== i)); }} aria-label={`Remove ${f.name}`} className="flex size-11 shrink-0 items-center justify-center text-ox hover:text-ember"><Cross /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Cross() {
  return <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="m2 2 10 10M12 2 2 12" /></svg>;
}

/** Off-screen field that only automated senders fill in */
export function Trap() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
      <label>Fax number<input name="fax_number" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}

type TurnstileApi = { render: (el: HTMLElement, o: Record<string, unknown>) => string; remove: (id: string) => void };

/** Spam check. Renders nothing until a site key is configured. */
export function Turnstile({ attempt }: { attempt: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  useEffect(() => {
    if (!key || !ref.current) return;
    const el = ref.current;
    let widget: string | undefined;
    const api = () => (window as unknown as { turnstile?: TurnstileApi }).turnstile;
    const draw = () => { widget ??= api()?.render(el, { sitekey: key, theme: "light" }); };
    const src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    let script = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (!script) { script = document.createElement("script"); script.src = src; script.async = true; document.head.append(script); }
    if (api()) draw(); else script.addEventListener("load", draw);
    return () => { script.removeEventListener("load", draw); if (widget) api()?.remove(widget); };
  }, [key, attempt]);
  return key ? <div ref={ref} /> : null;
}

export function ErrorSummary({ message, count }: { message: string; count: number }) {
  if (!message) return null;
  return (
    <p role="alert" className="rounded-[1.25rem] bg-[#fbe1d8] px-5 py-4 font-semibold text-[#8f1d14]">
      {message}{count > 1 ? ` ${count} fields need attention.` : ""}
    </p>
  );
}

export function Success({ reference, seller, onReset }: { reference: string | null; seller?: boolean; onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.focus(); ref.current?.scrollIntoView({ block: "center" }); }, []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="py-6 !outline-none">
      <svg aria-hidden viewBox="0 0 96 96" className="size-20" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M50 6c24 1 41 18 40 42S70 91 46 90 5 71 6 47 26 5 50 6Z" fill="#f3cdb2" /><path d="M29 50c6 2 11 7 14 14 6-15 14-25 27-32" stroke="#a5311a" strokeWidth="6" /></svg>
      <h2 className="h2 mt-6 text-ox">Thank you.</h2>
      <p className="lead mt-4 max-w-lg">
        We received your request{reference && <> <strong className="whitespace-nowrap text-ox">{reference}</strong></>}. A Tekno representative will contact you about {seller ? "your inventory" : "pricing, availability"} and next steps.
      </p>
      <button type="button" onClick={onReset} className="btn btn-soft mt-7">{seller ? "Submit more inventory" : "Send another request"}</button>
    </div>
  );
}

/** Shown where the site has no server: the visitor sends the request from their own mailbox. */
export function EmailHandoff({ email, onEdit }: { email: RequestEmail; onEdit: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState("");
  useEffect(() => { ref.current?.focus(); ref.current?.scrollIntoView({ block: "center" }); }, []);
  const copy = () => navigator.clipboard.writeText(email.body).then(() => setCopied("Copied."), () => setCopied("Copying is blocked in this browser. Select the text below instead."));
  return (
    <div ref={ref} tabIndex={-1} className="py-6 !outline-none">
      <h2 className="h2 text-ox">One last step: send it.</h2>
      <p className="lead mt-4 max-w-xl">
        Your request is ready but has not been sent yet. Open it in your email app and press send, or copy it into an email to <a className="tlink" href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      {email.long && <p className="mt-4 max-w-xl font-semibold text-ember">This list is too long to fill in for you. Copy the request first, then paste it into the email.</p>}
      {email.files.length > 0 && <p className="mt-4 max-w-xl font-semibold text-ember">Please attach {email.files.join(", ")} to the email yourself.</p>}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a href={email.href} className="btn btn-primary">Open in my email app</a>
        <button type="button" onClick={copy} className="btn btn-soft">Copy my request</button>
        <button type="button" onClick={onEdit} className="min-h-11 px-3 font-semibold text-muted hover:text-ember">Go back and edit</button>
      </div>
      <p role="status" className="mt-3 min-h-6 text-muted">{copied}</p>
      <pre tabIndex={0} aria-label="Your request" className="mt-3 max-h-80 overflow-auto rounded-[1.75rem] bg-sand p-6 font-sans text-[0.95rem] whitespace-pre-wrap">{email.body}</pre>
    </div>
  );
}
