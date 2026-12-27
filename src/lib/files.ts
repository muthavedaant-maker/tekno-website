export const MAX_FILES = 8;
/** Hosting accepts request bodies up to 4.5 MB, so all files together stay below that. */
export const MAX_TOTAL_BYTES = 4 * 1024 * 1024;
export const ACCEPT = ".xlsx,.xls,.csv,.pdf,.png,.jpg,.jpeg,.webp";

const extensions = ACCEPT.split(",").map((e) => e.slice(1));
export const extensionOf = (name: string) => name.toLowerCase().split(".").pop() ?? "";

export function checkFiles(files: { name: string; size: number }[]): string | null {
  if (files.length > MAX_FILES) return `Attach up to ${MAX_FILES} files.`;
  for (const f of files) {
    if (!extensions.includes(extensionOf(f.name))) return `${f.name} is not an accepted type. Use Excel, CSV, PDF or an image.`;
    if (f.size === 0) return `${f.name} is empty.`;
  }
  if (files.reduce((n, f) => n + f.size, 0) > MAX_TOTAL_BYTES) return "Files can total up to 4 MB. Email larger lists to us instead.";
  return null;
}

const starts = (b: Uint8Array, ...sig: number[]) => sig.every((v, i) => b[i] === v);

/** Compares the first bytes with the extension, so a renamed file is refused. */
export function contentMatches(name: string, b: Uint8Array): boolean {
  switch (extensionOf(name)) {
    case "xlsx": return starts(b, 0x50, 0x4b, 0x03, 0x04);
    case "xls": return starts(b, 0xd0, 0xcf, 0x11, 0xe0);
    case "pdf": return starts(b, 0x25, 0x50, 0x44, 0x46);
    case "png": return starts(b, 0x89, 0x50, 0x4e, 0x47);
    case "jpg":
    case "jpeg": return starts(b, 0xff, 0xd8, 0xff);
    case "webp": return starts(b, 0x52, 0x49, 0x46, 0x46) && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50;
    case "csv": return !b.slice(0, 4096).includes(0);
    default: return false;
  }
}
