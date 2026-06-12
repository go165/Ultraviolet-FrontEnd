import type { ReactNode } from "react";
import { getStatusAlertConfig, type StatusAlertTone } from "../lib/status-alert";

type StatusAlertProps = {
  tone?: StatusAlertTone;
  title: string;
  details?: ReactNode;
  actions?: ReactNode;
};

export function StatusAlert({ tone = "neutral", title, details, actions }: StatusAlertProps) {
  const alert = getStatusAlertConfig(tone);

  return (
    <div
      className={`status-alert status-alert-${alert.tone}`}
      role={alert.role}
      aria-live={alert.ariaLive}
      aria-label={`${alert.label}: ${title}`}
    >
      <div className="status-alert-marker" aria-hidden="true">
        {alert.label}
      </div>
      <div className="status-alert-content">
        <p className="status-alert-title">{title}</p>
        {details ? <div className="status-alert-details">{details}</div> : null}
        {actions ? <div className="status-alert-actions">{actions}</div> : null}
      </div>
    </div>
  );
}
