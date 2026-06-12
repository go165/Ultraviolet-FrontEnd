import assert from "node:assert/strict";
import { test } from "node:test";
import { pathToFileURL } from "node:url";

const statusAlertModuleUrl = pathToFileURL(new URL("../lib/status-alert.ts", import.meta.url).pathname).href;
const { getStatusAlertConfig } = await import(statusAlertModuleUrl);

test("critical alerts use assertive alert semantics", () => {
  assert.deepEqual(getStatusAlertConfig("critical"), {
    tone: "critical",
    role: "alert",
    ariaLive: "assertive",
    label: "Critical",
  });
});

test("non-critical alerts use polite status semantics", () => {
  assert.equal(getStatusAlertConfig("warning").role, "status");
  assert.equal(getStatusAlertConfig("info").ariaLive, "polite");
  assert.equal(getStatusAlertConfig("success").label, "Success");
  assert.equal(getStatusAlertConfig("neutral").label, "Status");
});
