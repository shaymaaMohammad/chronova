import type { Lap } from "../../../hooks/useStopwatch";

import { formatTimer } from "../../../helpers/format-duration";

import { LapHistoryStyles } from "./styles";

interface LapHistoryProps {
  laps: Lap[];
}

function LapHistory({ laps }: LapHistoryProps) {
  const fastestLap = laps.reduce<Lap | null>(
    (fastest, lap) =>
      !fastest || lap.lapTime < fastest.lapTime ? lap : fastest,
    null,
  );

  const slowestLap = laps.reduce<Lap | null>(
    (slowest, lap) =>
      !slowest || lap.lapTime > slowest.lapTime ? lap : slowest,
    null,
  );

  return (
    <LapHistoryStyles>
      <div className="laps-header">
        <div>
          <span className="section-caption">PERFORMANCE</span>

          <h2>Lap History</h2>
        </div>

        <span className="laps-count">
          {String(laps.length).padStart(2, "0")} LAPS
        </span>
      </div>

      {laps.length === 0 ? (
        <div className="empty-laps">
          <span className="empty-icon">◎</span>

          <p>No laps recorded yet</p>

          <span>Your performance history will appear here.</span>
        </div>
      ) : (
        <>
          {laps.length >= 2 && (
            <div className="lap-highlights">
              <div className="highlight-card fastest">
                <span className="highlight-label">FASTEST LAP</span>

                <strong>{formatTimer(fastestLap?.lapTime ?? 0)}</strong>

                <span>LAP {String(fastestLap?.id ?? 0).padStart(2, "0")}</span>
              </div>

              <div className="highlight-card slowest">
                <span className="highlight-label">SLOWEST LAP</span>

                <strong>{formatTimer(slowestLap?.lapTime ?? 0)}</strong>

                <span>LAP {String(slowestLap?.id ?? 0).padStart(2, "0")}</span>
              </div>
            </div>
          )}

          <div className="laps-table">
            <div className="laps-table-header">
              <span>LAP</span>
              <span>LAP TIME</span>
              <span>TOTAL TIME</span>
            </div>

            {laps.map((lap) => {
              const isFastest = laps.length >= 2 && lap.id === fastestLap?.id;

              const isSlowest = laps.length >= 2 && lap.id === slowestLap?.id;

              return (
                <div
                  className={`lap-row ${isFastest ? "fastest" : ""} ${
                    isSlowest ? "slowest" : ""
                  }`}
                  key={lap.id}
                >
                  <span className="lap-number">
                    {String(lap.id).padStart(2, "0")}

                    {isFastest && <span className="lap-badge">FASTEST</span>}

                    {isSlowest && <span className="lap-badge">SLOWEST</span>}
                  </span>

                  <span className="lap-time">{formatTimer(lap.lapTime)}</span>

                  <span className="lap-total">
                    {formatTimer(lap.totalTime)}
                  </span>
                </div>
              );
            })}
          </div>
        </>
      )}
    </LapHistoryStyles>
  );
}

export default LapHistory;
