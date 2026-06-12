import assert from "node:assert/strict";
import { test } from "node:test";
import { pathToFileURL } from "node:url";

const moneyModuleUrl = pathToFileURL(new URL("../lib/money.ts", import.meta.url).pathname).href;
const { formatAtomicParts } = await import(moneyModuleUrl);

test("formatAtomicParts preserves exact USDC precision", () => {
  assert.deepEqual(formatAtomicParts("123456789", "USDC"), {
    canonical: "12.3456789",
    display: "12.3456789",
    assetLabel: "USDC",
    issuerLabel: null,
  });
});

test("formatAtomicParts keeps small amounts readable without floating point parsing", () => {
  assert.equal(formatAtomicParts("1", "USDC").canonical, "0.0000001");
  assert.equal(formatAtomicParts("1", "USDC").display, "0.0000001");
});

test("formatAtomicParts preserves a trailing zero in display amount", () => {
  const amount = formatAtomicParts("10000000", "USDC");

  assert.equal(amount.canonical, "1.0000000");
  assert.equal(amount.display, "1.0");
});

test("formatAtomicParts includes issuer identity when present", () => {
  const amount = formatAtomicParts("25000000", "USDC", "GA5ZSEJYB37C5T5ZXFX4S2XW5NH6OTY2TO6R5G6J2A4F6MN7P3Y3KQAA");

  assert.equal(amount.assetLabel, "USDC");
  assert.equal(amount.issuerLabel, "USDC:GA5ZSEJYB37C5T5ZXFX4S2XW5NH6OTY2TO6R5G6J2A4F6MN7P3Y3KQAA");
});
