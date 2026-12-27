import "server-only";
import { after } from "next/server";
import type { z } from "zod";
import { checkFiles, contentMatches, MAX_TOTAL_BYTES } from "@/lib/files";
import { fieldErrors, type InventoryPayload, type RfqPayload } from "@/lib/schema";
import { site } from "@/lib/site";
import { notify } from "./notify";
import { save, storeReady, type Kind, type Upload } from "./store";

const WINDOW = 10 * 60_000;
const LIMIT = 8;
const hits = new Map<string, number[]>();

/** Best effort per server instance. Turnstile is the main defence once its keys are set. */
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW) hits.delete(k);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

async function human(token: FormDataEntryValue | null, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== "string" || !token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ secret, response: token, remoteip: ip }),
    signal: AbortSignal.timeout(10_000),
  });
  return Boolean(((await res.json()) as { success?: boolean }).success);
}

const fail = (status: number, message: string, errors?: Record<string, string>) => Response.json({ message, errors }, { status });
const fallback = `Please email ${site.email} or call ${site.phone}.`;

export async function intake(request: Request, kind: Kind, schema: z.ZodType<RfqPayload | InventoryPayload>) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return fail(403, "This form can only be sent from our website.");
  if (Number(request.headers.get("content-length") ?? 0) > MAX_TOTAL_BYTES + 400_000) return fail(413, "Files can total up to 4 MB.");
  if (!storeReady()) {
    console.error("Form storage is not configured: set SUPABASE_URL and SUPABASE_SECRET_KEY");
    return fail(503, `We could not save your request just now. ${fallback}`);
  }

  let form: FormData;
  let raw: unknown;
  try {
    form = await request.formData();
    raw = JSON.parse(String(form.get("payload")));
  } catch {
    return fail(400, "We could not read the form. Please try again.");
  }

  // Hidden field that people never see. Answer politely and save nothing.
  if (form.get("fax_number")) return Response.json({ reference: null });

  const submission = String(form.get("submission") ?? "");
  if (!/^[0-9a-f-]{36}$/.test(submission)) return fail(400, "Please reload the page and try again.");
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (limited(ip)) return fail(429, `Too many requests from this connection. Wait a few minutes, or ${fallback.charAt(0).toLowerCase()}${fallback.slice(1)}`);

  const parsed = schema.safeParse(raw);
  if (!parsed.success) return fail(422, "Please check the highlighted fields.", fieldErrors(parsed.error));

  const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (!parsed.data.items.length && !files.length) return fail(422, "Add at least one product, or attach your list.", { items: "Add at least one product, or attach your list." });
  const problem = checkFiles(files);
  if (problem) return fail(422, problem, { files: problem });
  const uploads: Upload[] = await Promise.all(files.map(async (f) => ({ name: f.name, type: f.type || "application/octet-stream", bytes: new Uint8Array(await f.arrayBuffer()) })));
  const odd = uploads.find((u) => !contentMatches(u.name, u.bytes));
  if (odd) return fail(422, `${odd.name} does not look like the file type it is named as.`, { files: `${odd.name} could not be read.` });

  try {
    if (!(await human(form.get("cf-turnstile-response"), ip))) return fail(403, "Please complete the check that you are a person, then send again.");
    const { reference, duplicate } = await save(kind, submission, parsed.data, uploads);
    if (!duplicate) after(() => notify(reference, parsed.data, uploads.length));
    return Response.json({ reference });
  } catch (error) {
    console.error(`${kind} submission failed`, error);
    return fail(502, `We could not save your request just now. Nothing you typed is lost, so you can try again. ${fallback}`);
  }
}
