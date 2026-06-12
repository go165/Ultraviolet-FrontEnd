export type VerificationState = "pass" | "fail" | "unknown" | "pending" | "not-applicable";

export type VerificationCheckConfig = {
  state: VerificationState;
  label: string;
  marker: string;
  tone: "success" | "danger" | "neutral" | "warning" | "muted";
  accessibleName: string;
};

const configByState: Record<VerificationState, Omit<VerificationCheckConfig, "accessibleName">> = {
  pass: {
    state: "pass",
    label: "Pass",
    marker: "OK",
    tone: "success",
  },
  fail: {
    state: "fail",
    label: "Fail",
    marker: "NO",
    tone: "danger",
  },
  unknown: {
    state: "unknown",
    label: "Unknown",
    marker: "?",
    tone: "neutral",
  },
  pending: {
    state: "pending",
    label: "Pending",
    marker: "...",
    tone: "warning",
  },
  "not-applicable": {
    state: "not-applicable",
    label: "N/A",
    marker: "NA",
    tone: "muted",
  },
};

export function getVerificationCheckConfig(state: VerificationState, name: string): VerificationCheckConfig {
  const config = configByState[state];

  return {
    ...config,
    accessibleName: `${name}: ${config.label}`,
  };
}
