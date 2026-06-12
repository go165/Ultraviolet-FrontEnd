"use client";

import { useMemo, useState } from "react";

type CopyState = "idle" | "copied" | "failed";

type CopyableValueProps = {
  value: string;
  label: string;
  leading?: number;
  trailing?: number;
};

export function truncateValue(value: string, leading = 10, trailing = 8) {
  const head = Math.max(1, leading);
  const tail = Math.max(1, trailing);

  if (value.length <= head + tail + 1) {
    return value;
  }

  return `${value.slice(0, head)}...${value.slice(-tail)}`;
}

export function CopyableValue({ value, label, leading = 10, trailing = 8 }: CopyableValueProps) {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const displayValue = useMemo(() => truncateValue(value, leading, trailing), [leading, trailing, value]);

  async function copyValue() {
    setCopyState("idle");

    try {
      await navigator.clipboard.writeText(value);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  return (
    <span className="copyable-value">
      <span className="copyable-text mono" title={value} aria-label={`${label}: ${value}`}>
        {displayValue}
      </span>
      <button className="copy-button" type="button" onClick={copyValue} aria-label={`Copy ${label}`}>
        Copy
      </button>
      <span className="copy-status" role="status" aria-live="polite">
        {copyState === "copied" ? "Copied" : null}
        {copyState === "failed" ? "Copy failed" : null}
      </span>
    </span>
  );
}
