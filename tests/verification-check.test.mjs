import assert from "node:assert/strict";
import { test } from "node:test";
import { pathToFileURL } from "node:url";

const verificationModuleUrl = pathToFileURL(new URL("../lib/verification-check.ts", import.meta.url).pathname).href;
const { getVerificationCheckConfig } = await import(verificationModuleUrl);

test("pass and fail states use distinct labels and markers", () => {
  assert.equal(getVerificationCheckConfig("pass", "Backend state").label, "Pass");
  assert.equal(getVerificationCheckConfig("pass", "Backend state").marker, "OK");
  assert.equal(getVerificationCheckConfig("fail", "Backend state").label, "Fail");
  assert.equal(getVerificationCheckConfig("fail", "Backend state").marker, "NO");
});

test("unknown and pending states are distinct", () => {
  assert.equal(getVerificationCheckConfig("unknown", "Wallet submission").marker, "?");
  assert.equal(getVerificationCheckConfig("pending", "Wallet submission").marker, "...");
  assert.notEqual(
    getVerificationCheckConfig("unknown", "Wallet submission").label,
    getVerificationCheckConfig("pending", "Wallet submission").label,
  );
});

test("not-applicable has a muted non-color-only label", () => {
  const check = getVerificationCheckConfig("not-applicable", "Settlement");

  assert.equal(check.label, "N/A");
  assert.equal(check.marker, "NA");
  assert.equal(check.accessibleName, "Settlement: N/A");
});
