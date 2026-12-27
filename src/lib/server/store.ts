import "server-only";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type Kind = "rfq" | "inventory";
export type Upload = { name: string; type: string; bytes: Uint8Array<ArrayBuffer> };
type Saved = { reference: string; duplicate: boolean };

const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
const key = process.env.SUPABASE_SECRET_KEY;
const localAllowed = process.env.NODE_ENV !== "production" || process.env.TEKNO_LOCAL_STORE === "1";

export const storeReady = () => Boolean(url && key) || localAllowed;

const safeName = (name: string, i: number) => `${i + 1}-${name.normalize("NFKD").replace(/[^\w.-]+/g, "_").slice(-80)}`;

async function supabase(pathname: string, init: RequestInit) {
  const res = await fetch(`${url}${pathname}`, {
    ...init,
    headers: { apikey: key!, authorization: `Bearer ${key}`, ...init.headers },
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`Supabase ${pathname} answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return res;
}

/** Saves the files, then the record. The same submission key always returns the same reference. */
export async function save(kind: Kind, submission: string, payload: unknown, uploads: Upload[]): Promise<Saved> {
  const files = uploads.map((f, i) => ({ path: `${kind}/${submission}/${safeName(f.name, i)}`, name: f.name, size: f.bytes.length }));
  if (!url || !key) return saveLocal(kind, submission, payload, uploads, files);

  await Promise.all(files.map((f, i) =>
    supabase(`/storage/v1/object/intake/${f.path}`, { method: "POST", headers: { "content-type": uploads[i].type, "x-upsert": "true" }, body: uploads[i].bytes }),
  ));
  const res = await supabase("/rest/v1/rpc/submit_intake", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ p_kind: kind, p_submission: submission, p_payload: payload, p_files: files }),
  });
  const [row] = (await res.json()) as Saved[];
  if (!row?.reference) throw new Error("Supabase saved no reference");
  return row;
}

type LocalRow = { reference: string; submission: string; createdAt: string; payload: unknown; files: { path: string; name: string; size: number }[] };
let queue: Promise<unknown> = Promise.resolve();

/** Development only: records go to .data so the forms can be tried without any accounts. */
function saveLocal(kind: Kind, submission: string, payload: unknown, uploads: Upload[], files: LocalRow["files"]): Promise<Saved> {
  const run = async () => {
    const dir = path.join(process.cwd(), ".data");
    const db = path.join(dir, `${kind}.json`);
    await mkdir(dir, { recursive: true });
    const rows: LocalRow[] = JSON.parse(await readFile(db, "utf8").catch(() => "[]"));
    const seen = rows.find((r) => r.submission === submission);
    if (seen) return { reference: seen.reference, duplicate: true };
    for (const [i, f] of files.entries()) {
      const target = path.join(dir, "files", f.path);
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, uploads[i].bytes);
    }
    const reference = `TKN-${kind === "rfq" ? "RFQ" : "INV"}-${String(rows.length + 1).padStart(6, "0")}`;
    rows.push({ reference, submission, createdAt: new Date().toISOString(), payload, files });
    await writeFile(db, JSON.stringify(rows, null, 2));
    return { reference, duplicate: false };
  };
  const next = queue.then(run, run);
  queue = next.catch(() => {});
  return next;
}
