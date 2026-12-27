"use client";
import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import type { z } from "zod";
import { checkFiles } from "@/lib/files";
import { fieldErrors } from "@/lib/schema";
import { requestEmail, type RequestEmail } from "@/lib/request-email";
import { site, staticSite } from "@/lib/site";

const never = () => () => {};
/** False while the server's HTML is taking over, true afterwards */
export const useHydrated = () => useSyncExternalStore(never, () => true, () => false);

type Options = { endpoint: string; schema: z.ZodType; onSaved?: () => void };

/** Where the browser sends a form if JavaScript has not loaded */
export const formTarget = (endpoint: string) =>
  staticSite ? { method: "post", action: `mailto:${site.email}`, encType: "text/plain" } : { method: "post", action: endpoint };

export function useIntake({ endpoint, schema, onSaved }: Options) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [done, setDone] = useState<{ reference: string | null } | null>(null);
  const [email, setEmail] = useState<RequestEmail | null>(null);
  const busy = useRef(false);
  // One key per request, so a double click or a retry never creates a second record.
  const submission = useRef<string | null>(null);

  function show(form: HTMLFormElement, next: Record<string, string>, text: string) {
    setErrors(next);
    setMessage(text);
    requestAnimationFrame(() => {
      const el = Array.from(form.querySelectorAll<HTMLElement>("[data-field]")).find((n) => next[n.dataset.field!]);
      (el ?? form.querySelector<HTMLElement>('[role="alert"]'))?.scrollIntoView({ block: "center" });
      el?.focus({ preventScroll: true });
    });
  }

  async function submit(e: FormEvent<HTMLFormElement>, payload: { items: unknown[] }, files: File[]) {
    e.preventDefault();
    const form = e.currentTarget;
    if (busy.current) return;
    const parsed = schema.safeParse(payload);
    const found = parsed.success ? {} : fieldErrors(parsed.error);
    const fileProblem = checkFiles(files);
    if (fileProblem) found.files = fileProblem;
    if (!payload.items.length && !files.length) found["items.0.part"] = "Enter a product or part number, or attach a list.";
    if (Object.keys(found).length) return show(form, found, "Please check the highlighted fields.");

    if (staticSite) {
      setErrors({});
      setMessage("");
      return setEmail(requestEmail(parsed.data as Record<string, unknown>, files.map((f) => f.name)));
    }

    busy.current = true;
    setSending(true);
    setErrors({});
    setMessage("");
    try {
      const body = new FormData();
      submission.current ??= crypto.randomUUID();
      body.set("submission", submission.current);
      body.set("payload", JSON.stringify(payload));
      const own = new FormData(form);
      for (const k of ["fax_number", "cf-turnstile-response"]) body.set(k, String(own.get(k) ?? ""));
      files.forEach((f) => body.append("files", f, f.name));
      const res = await fetch(endpoint, { method: "POST", body, signal: AbortSignal.timeout(60_000) });
      const data = (await res.json().catch(() => ({}))) as { reference?: string | null; message?: string; errors?: Record<string, string> };
      if (!res.ok) {
        setAttempt((n) => n + 1);
        return show(form, data.errors ?? {}, data.message ?? `Something went wrong on our side. Please try again, or email ${site.email}.`);
      }
      submission.current = null;
      onSaved?.();
      setDone({ reference: data.reference ?? null });
    } catch {
      setAttempt((n) => n + 1);
      show(form, {}, `We could not reach the server. Check your connection and send again, or email ${site.email}.`);
    } finally {
      busy.current = false;
      setSending(false);
    }
  }

  return { errors, message, sending, attempt, done, email, edit: () => setEmail(null), reset: () => setDone(null), submit };
}
