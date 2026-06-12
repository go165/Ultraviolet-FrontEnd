import { getVerificationCheckConfig, type VerificationState } from "../lib/verification-check";

type VerificationCheckProps = {
  name: string;
  state: VerificationState;
  detail?: string;
};

export function VerificationCheck({ name, state, detail }: VerificationCheckProps) {
  const check = getVerificationCheckConfig(state, name);

  return (
    <li className={`verification-check verification-check-${check.tone}`} aria-label={check.accessibleName}>
      <span className="verification-check-marker" aria-hidden="true">
        {check.marker}
      </span>
      <span className="verification-check-body">
        <span className="verification-check-name">{name}</span>
        {detail ? <span className="verification-check-detail">{detail}</span> : null}
      </span>
      <span className="verification-check-label">{check.label}</span>
    </li>
  );
}
