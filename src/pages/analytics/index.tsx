import useAnalytics from "../../hooks/useAnalytics";

import StatCard from "../../components/atoms/stat-card";
import PageHeading from "../../components/molecules/page-heading";

import { formatDuration } from "../../helpers/format-duration";

import { AnalyticsPageStyles } from "./styles";

function Analytics() {
  const analytics = useAnalytics();

  const maxFocusTime = Math.max(
    ...analytics.weeklyActivity.map((day) => day.focusTime),
    1,
  );

  const pomodoroPercentage =
    analytics.totalSessions > 0
      ? (analytics.pomodoroSessions / analytics.totalSessions) * 100
      : 0;

  const stopwatchPercentage =
    analytics.totalSessions > 0
      ? (analytics.stopwatchSessions / analytics.totalSessions) * 100
      : 0;

  return (
    <AnalyticsPageStyles>
      <PageHeading
        eyebrow="YOUR PERFORMANCE"
        title="Focus Analytics"
        description="A clearer view of your time, consistency, and focus habits."
        aside={
          <div className="date-label">
            <span>REPORT PERIOD</span>
            <strong>LAST 7 DAYS</strong>
          </div>
        }
      />

      <section className="stats-grid">
        <StatCard
          label="TOTAL FOCUS TIME"
          value={formatDuration(analytics.totalFocusTime)}
          description="Across all completed sessions"
          highlight
        />

        <StatCard
          label="TOTAL SESSIONS"
          value={analytics.totalSessions}
          description="Completed focus sessions"
        />

        <StatCard
          label="TODAY'S FOCUS"
          value={formatDuration(analytics.todayFocusTime)}
          description={`${analytics.todaySessions} sessions today`}
        />

        <StatCard
          label="AVERAGE SESSION"
          value={formatDuration(analytics.averageSessionTime)}
          description="Average completed session length"
        />
      </section>

      <section className="analytics-grid">
        <article className="analytics-card activity-card">
          <div className="card-heading">
            <div>
              <span className="eyebrow">CONSISTENCY</span>
              <h2>Weekly Activity</h2>
            </div>

            <span className="card-meta">7 DAYS</span>
          </div>

          <div className="weekly-chart">
            {analytics.weeklyActivity.map((day) => {
              const height = (day.focusTime / maxFocusTime) * 100;

              return (
                <div className="chart-column" key={day.day}>
                  <div className="bar-area">
                    {day.focusTime > 0 && (
                      <span className="bar-tooltip">
                        {formatDuration(day.focusTime)}
                      </span>
                    )}

                    <div
                      className={`chart-bar ${
                        day.focusTime > 0 ? "active" : ""
                      }`}
                      style={{
                        height: `${Math.max(
                          height,
                          day.focusTime > 0 ? 5 : 0,
                        )}%`,
                      }}
                    />
                  </div>

                  <span className="chart-day">{day.day}</span>
                </div>
              );
            })}
          </div>

          <div className="chart-footer">
            <span>BEST DAY</span>

            <strong>
              {analytics.bestDay.focusTime > 0
                ? `${analytics.bestDay.day} · ${formatDuration(
                    analytics.bestDay.focusTime,
                  )}`
                : "No activity yet"}
            </strong>
          </div>
        </article>

        <article className="analytics-card distribution-card">
          <div className="card-heading">
            <div>
              <span className="eyebrow">YOUR WORKFLOW</span>
              <h2>Session Types</h2>
            </div>
          </div>

          <div className="distribution-total">
            <strong>{analytics.totalSessions}</strong>
            <span>total sessions</span>
          </div>

          <div className="distribution-track">
            <div
              className="distribution-pomodoro"
              style={{ width: `${pomodoroPercentage}%` }}
            />

            <div
              className="distribution-stopwatch"
              style={{ width: `${stopwatchPercentage}%` }}
            />
          </div>

          <div className="distribution-legend">
            <div>
              <span className="legend-dot pomodoro-dot" />
              <span>Pomodoro</span>
              <strong>{analytics.pomodoroSessions}</strong>
            </div>

            <div>
              <span className="legend-dot stopwatch-dot" />
              <span>Stopwatch</span>
              <strong>{analytics.stopwatchSessions}</strong>
            </div>
          </div>
        </article>
      </section>

      {analytics.totalSessions === 0 && (
        <div className="empty-analytics">
          <span className="empty-mark">◎</span>

          <h2>Your focus story starts here.</h2>

          <p>
            Complete your first focus session and your performance insights will
            appear here.
          </p>
        </div>
      )}
    </AnalyticsPageStyles>
  );
}

export default Analytics;
