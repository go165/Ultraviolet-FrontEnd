export type TimelineItemStatus = "complete" | "current" | "pending" | "failed" | "neutral";

export type TimelineItemInput = {
  id: string;
  title: string;
  status: TimelineItemStatus;
  timestamp?: string | null;
  description?: string;
  metadata?: Array<{ label: string; value: string }>;
};

export type TimelineStatusConfig = {
  label: string;
  marker: string;
  tone: "success" | "info" | "warning" | "danger" | "neutral";
};

const statusConfig: Record<TimelineItemStatus, TimelineStatusConfig> = {
  complete: {
    label: "Complete",
    marker: "Done",
    tone: "success",
  },
  current: {
    label: "Current",
    marker: "Now",
    tone: "info",
  },
  pending: {
    label: "Pending",
    marker: "Next",
    tone: "warning",
  },
  failed: {
    label: "Failed",
    marker: "Fail",
    tone: "danger",
  },
  neutral: {
    label: "Info",
    marker: "Info",
    tone: "neutral",
  },
};

export function getTimelineStatusConfig(status: TimelineItemStatus): TimelineStatusConfig {
  return statusConfig[status];
}

export function formatTimelineTimestamp(timestamp?: string | null) {
  if (!timestamp) {
    return "Time unavailable";
  }

  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return "Time unavailable";
  }

  return date.toLocaleString();
}

export function getTimelineItemAccessibleName(item: TimelineItemInput) {
  const status = getTimelineStatusConfig(item.status);
  const timestamp = formatTimelineTimestamp(item.timestamp);

  return `${item.title}: ${status.label}. ${timestamp}`;
}
