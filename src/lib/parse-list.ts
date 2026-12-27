export type ParsedRow = { manufacturer: string; part: string; quantity: string; condition: string; price: string };

type Column = keyof ParsedRow;
const headers: [Column, RegExp][] = [
  ["quantity", /^(qty|quantity|units|count|pcs|pieces)\b/i],
  ["price", /price|cost/i],
  ["condition", /^cond/i],
  ["manufacturer", /^(manufacturer|mfr|mfg|brand|make|vendor)\b/i],
  ["part", /part|model|mpn|sku|product|description|item/i],
];

/** Splits CSV or spreadsheet text into cells, honouring quotes. */
export function splitCells(text: string): string[][] {
  const src = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const firstLine = src.split("\n", 1)[0];
  const sep = src.includes("\t") ? "\t" : firstLine.split(";").length > firstLine.split(",").length ? ";" : ",";
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"' && cell.trim() === "") { quoted = true; cell = ""; }
    else if (c === sep) { row.push(cell.trim()); cell = ""; }
    else if (c === "\n") { row.push(cell.trim()); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  row.push(cell.trim());
  rows.push(row);
  return rows.filter((r) => r.some(Boolean));
}

const isCount = (s: string) => /^\d{1,3}(,\d{3})+$|^\d+$/.test(s.trim());
const digits = (s: string) => s.replace(/[^\d]/g, "");
const blank = (): ParsedRow => ({ manufacturer: "", part: "", quantity: "", condition: "", price: "" });

/** Reads "100 x RTX 5080", "RTX 5080 x 100" or a plain part number. */
export function parseLine(line: string): ParsedRow {
  const s = line.trim().replace(/^[-*•]\s*/, "");
  const lead = s.match(/^(\d{1,3}(?:,\d{3})+|\d+)\s*(?:x|×|pcs\.?|units?|pieces)?\s+(?:of\s+)?(\D.*|\d.*[a-z].*)$/i);
  if (lead) return { ...blank(), quantity: digits(lead[1]), part: lead[2].trim() };
  const tail = s.match(/^(.+?)[\s,:-]+(?:(?:x|×|qty:?)\s*(\d[\d,]*)|(\d[\d,]*)\s*(?:pcs|units?|pieces))$/i);
  if (tail) return { ...blank(), quantity: digits(tail[2] ?? tail[3]), part: tail[1].trim() };
  return { ...blank(), part: s };
}

/** Turns a pasted list, CSV or copied spreadsheet range into quote rows. */
export function parseList(text: string): ParsedRow[] {
  const cells = splitCells(text);
  if (!cells.length) return [];
  const map = new Map<number, Column>();
  cells[0].forEach((h, i) => {
    const hit = headers.find(([col, re]) => re.test(h) && ![...map.values()].includes(col));
    if (hit) map.set(i, hit[0]);
  });
  const columns = [...map.values()];
  if (cells[0].length > 1 && columns.includes("part") && columns.includes("quantity")) {
    return cells.slice(1).map((r) => {
      const out = blank();
      map.forEach((col, i) => { out[col] = col === "quantity" ? digits((r[i] ?? "").split(".")[0]) : (r[i] ?? ""); });
      return out;
    }).filter((r) => r.part);
  }
  return cells.map((r) => {
    const filled = r.filter(Boolean);
    if (filled.length === 1 || !filled.some(isCount)) return parseLine(filled.join(" "));
    const q = filled.findIndex(isCount);
    const rest = filled.filter((_, i) => i !== q);
    return { ...blank(), quantity: digits(filled[q]), part: rest.join(" ") };
  }).filter((r) => r.part);
}

/** Matches loose wording such as "sealed" or "refurb" to the options in the form. */
export function matchCondition<T extends string>(value: string, options: readonly T[]): T {
  const v = value.toLowerCase();
  const key = /refurb/.test(v) ? "refurb" : /open/.test(v) ? "open" : /seal|new/.test(v) ? "sealed" : /used|pull/.test(v) ? "used" : "";
  return options.find((o) => key && o.toLowerCase().includes(key)) ?? options[0];
}
