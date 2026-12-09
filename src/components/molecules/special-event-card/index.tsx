import type { SpecialEvent } from "../../../types/event.types";

import { SpecialEventCardStyles } from "./styles";

interface SpecialEventCardProps {
  event: SpecialEvent;
  onSelect: (event: SpecialEvent) => void;
}

function SpecialEventCard({ event, onSelect }: SpecialEventCardProps) {
  const formattedDate = event.date
    ? new Date(`${event.date}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      })
    : "";

  return (
    <SpecialEventCardStyles
      $type={event.type}
      type="button"
      onClick={() => onSelect(event)}
    >
      <div className="card-top">
        <div className="event-icon">{event.icon}</div>

        <span className="event-badge">{event.badge}</span>
      </div>

      <div className="card-content">
        <h3>{event.title}</h3>

        <p>{event.description}</p>
      </div>

      <div className="card-footer">
        <div className="event-info">
          {formattedDate && <span>{formattedDate}</span>}

          {event.time && <span>{event.time}</span>}
        </div>

        <span className="open-label">
          Explore <span>→</span>
        </span>
      </div>

      <div className="card-decoration"></div>
    </SpecialEventCardStyles>
  );
}

export default SpecialEventCard;
