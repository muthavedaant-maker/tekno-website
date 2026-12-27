import assert from "node:assert/strict";
import { test } from "node:test";
import { conditions } from "../src/lib/schema.ts";
import { checkFiles, contentMatches } from "../src/lib/files.ts";
import { matchCondition, parseList } from "../src/lib/parse-list.ts";

const brief = (rows: ReturnType<typeof parseList>) => rows.map((r) => [r.quantity, r.part]);

test("mixed list written as plain lines", () => {
  const text = "100 RTX 5080\n100 x RTX 5070 Ti\n19 Samsung PM9A3 15.36TB\n100 PowerEdge R6525\n10 Mellanox cables";
  assert.deepEqual(brief(parseList(text)), [["100", "RTX 5080"], ["100", "RTX 5070 Ti"], ["19", "Samsung PM9A3 15.36TB"], ["100", "PowerEdge R6525"], ["10", "Mellanox cables"]]);
});

test("part numbers that contain numbers keep them", () => {
  assert.deepEqual(brief(parseList("RTX 5080\nMZQL215THBLA\nGoPro HERO13 x 250\nInsta360 X5 - 300 units")), [["", "RTX 5080"], ["", "MZQL215THBLA"], ["250", "GoPro HERO13"], ["300", "Insta360 X5"]]);
});

test("CSV with headers, quotes and thousands", () => {
  const rows = parseList('Brand,Part Number,Qty,Condition,Target Price\r\nSamsung,"PM9A3, 15.36TB","1,200",sealed,$900\r\n,,,,\r\n');
  assert.deepEqual(rows, [{ manufacturer: "Samsung", part: "PM9A3, 15.36TB", quantity: "1200", condition: "sealed", price: "$900" }]);
});

test("range copied from a spreadsheet without headers", () => {
  assert.deepEqual(brief(parseList("PixelSnap charger\t30\nHERO13 Black\t250")), [["30", "PixelSnap charger"], ["250", "HERO13 Black"]]);
});

test("conditions and empty input", () => {
  assert.equal(matchCondition("Refurb A", conditions), "Refurbished");
  assert.equal(matchCondition("", conditions), "Any acceptable condition");
  assert.deepEqual(parseList("  \n "), []);
});

test("files: type, size and content", () => {
  assert.equal(checkFiles([{ name: "list.xlsx", size: 10 }]), null);
  assert.match(checkFiles([{ name: "run.exe", size: 10 }])!, /not an accepted type/);
  assert.match(checkFiles([{ name: "a.pdf", size: 5e6 }])!, /4 MB/);
  assert.equal(contentMatches("a.pdf", new TextEncoder().encode("%PDF-1.7")), true);
  assert.equal(contentMatches("a.png", new TextEncoder().encode("%PDF-1.7")), false);
});
