import { formatDuration } from "../../../helpers/format-duration";

import { FocusActivityStyles } from "./styles";

interface ActivityDay {
  day: string;
  date: string;
  duration: number;
}

interface FocusActivityProps {
  activity: ActivityDay[];
}

function FocusActivity({ activity }: FocusActivityProps) {
  const maxDuration = Math.max(...activity.map((day) => day.duration), 1);

  return (
    <FocusActivityStyles>
      <div className="activity-chart">
        {activity.map((day) => {
          const height = (day.duration / maxDuration) * 100;

          return (
            <div className="activity-column" key={day.date}>
              <div className="bar-area">
                {day.duration > 0 && (
                  <span className="bar-tooltip">
                    {formatDuration(day.duration)}
                  </span>
                )}

                <div
                  className={`activity-bar ${day.duration > 0 ? "active" : ""}`}
                  style={{
                    height: `${Math.max(height, day.duration > 0 ? 5 : 0)}%`,
                  }}
                />
              </div>

              <span className="activity-day">{day.day}</span>
            </div>
          );
        })}
      </div>
    </FocusActivityStyles>
  );
}

export default FocusActivity;
