import assert from "node:assert/strict";
import { test } from "node:test";
import { pathToFileURL } from "node:url";

const statusBadgeModuleUrl = pathToFileURL(new URL("../lib/status-badge.ts", import.meta.url).pathname).href;
const { getStatusBadgeConfig } = await import(statusBadgeModuleUrl);

test("getStatusBadgeConfig preserves invoice status labels with accessible names", () => {
  assert.deepEqual(getStatusBadgeConfig("paid"), {
    label: "Paid",
    tone: "success",
    accessibleName: "Paid status",
  });
});

test("getStatusBadgeConfig maps non-invoice operational statuses", () => {
  assert.equal(getStatusBadgeConfig("processing").tone, "info");
  assert.equal(getStatusBadgeConfig("disputed").tone, "danger");
  assert.equal(getStatusBadgeConfig("unverified").tone, "warning");
});

test("getStatusBadgeConfig humanizes unknown statuses with neutral fallback", () => {
  assert.deepEqual(getStatusBadgeConfig("ledger_replay_required"), {
    label: "Ledger Replay Required",
    tone: "neutral",
    accessibleName: "Ledger Replay Required status",
  });
});

test("getStatusBadgeConfig handles blank values as Unknown", () => {
  assert.deepEqual(getStatusBadgeConfig("   "), {
    label: "Unknown",
    tone: "neutral",
    accessibleName: "Unknown status",
  });
});
