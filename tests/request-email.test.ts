import assert from "node:assert/strict";
import { test } from "node:test";
import { requestEmail } from "../src/lib/request-email.ts";

const item = { manufacturer: "NVIDIA", part: "H200 & NVL", quantity: 4, condition: "Used", targetPrice: "" };
const data = { form: "short", name: "Ana", company: "Acme #1", email: "ana@example.com", country: "Chile", notes: "", items: [item] };

test("the email carries every filled field and skips blank ones", () => {
  const mail = requestEmail(data, ["list.csv"]);
  assert.equal(mail.body, "Items\n1. 4 x NVIDIA H200 & NVL (condition: Used)\n\nName: Ana\nCompany: Acme #1\nEmail: ana@example.com\nCountry: Chile\n\nAttached: list.csv");
  const url = new URL(mail.href);
  assert.equal(url.pathname, "sales@teknoinc.com");
  assert.equal(url.searchParams.get("subject"), "Quote request from Acme #1");
  assert.equal(url.searchParams.get("body"), mail.body.replace(/\n/g, "\r\n"));
  assert.equal(mail.long, false);
});

test("a long list is copied by hand instead of being cut off", () => {
  const mail = requestEmail({ ...data, items: Array(80).fill(item) }, []);
  assert.equal(mail.long, true);
  assert.ok(mail.href.length < 1900);
  assert.match(mail.body, /80\. 4 x NVIDIA/);
});
