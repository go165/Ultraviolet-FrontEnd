import assert from "node:assert/strict";
import { test } from "node:test";
import { pathToFileURL } from "node:url";

const timelineModuleUrl = pathToFileURL(new URL("../lib/timeline.ts", import.meta.url).pathname).href;
const { formatTimelineTimestamp, getTimelineItemAccessibleName, getTimelineStatusConfig } = await import(timelineModuleUrl);

test("missing or invalid timestamps render safely", () => {
  assert.equal(formatTimelineTimestamp(null), "Time unavailable");
  assert.equal(formatTimelineTimestamp(undefined), "Time unavailable");
  assert.equal(formatTimelineTimestamp("not-a-date"), "Time unavailable");
});

test("failed timeline items are identifiable without color alone", () => {
  const failed = getTimelineStatusConfig("failed");

  assert.equal(failed.label, "Failed");
  assert.equal(failed.marker, "Fail");
  assert.equal(failed.tone, "danger");
});

test("accessible names include title, status, and safe timestamp text", () => {
  assert.equal(
    getTimelineItemAccessibleName({
      id: "reconciliation",
      title: "Backend reconciliation",
      status: "pending",
      timestamp: null,
    }),
    "Backend reconciliation: Pending. Time unavailable",
  );
});
