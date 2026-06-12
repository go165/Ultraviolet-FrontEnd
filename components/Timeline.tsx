import {
  formatTimelineTimestamp,
  getTimelineItemAccessibleName,
  getTimelineStatusConfig,
  type TimelineItemInput,
} from "../lib/timeline";

type TimelineProps = {
  items: TimelineItemInput[];
  label: string;
};

export function Timeline({ items, label }: TimelineProps) {
  return (
    <ol className="timeline" aria-label={label}>
      {items.map((item) => {
        const status = getTimelineStatusConfig(item.status);

        return (
          <li
            key={item.id}
            className={`timeline-item timeline-item-${status.tone}`}
            tabIndex={0}
            aria-label={getTimelineItemAccessibleName(item)}
          >
            <span className="timeline-marker" aria-hidden="true">
              {status.marker}
            </span>
            <div className="timeline-body">
              <div className="timeline-heading">
                <span className="timeline-title">{item.title}</span>
                <span className="timeline-status">{status.label}</span>
              </div>
              <time className="timeline-time" dateTime={item.timestamp ?? undefined}>
                {formatTimelineTimestamp(item.timestamp)}
              </time>
              {item.description ? <p className="timeline-description">{item.description}</p> : null}
              {item.metadata?.length ? (
                <dl className="timeline-metadata">
                  {item.metadata.map((row) => (
                    <div key={row.label}>
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
