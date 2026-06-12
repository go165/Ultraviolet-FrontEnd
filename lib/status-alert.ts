export type StatusAlertTone = "critical" | "warning" | "info" | "success" | "neutral";

export type StatusAlertConfig = {
  tone: StatusAlertTone;
  role: "alert" | "status";
  ariaLive: "assertive" | "polite";
  label: string;
};

const labels: Record<StatusAlertTone, string> = {
  critical: "Critical",
  warning: "Warning",
  info: "Information",
  success: "Success",
  neutral: "Status",
};

export function getStatusAlertConfig(tone: StatusAlertTone): StatusAlertConfig {
  const isCritical = tone === "critical";

  return {
    tone,
    role: isCritical ? "alert" : "status",
    ariaLive: isCritical ? "assertive" : "polite",
    label: labels[tone],
  };
}
