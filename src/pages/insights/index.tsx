import useFocusInsights from "../../hooks/useFocusInsights";

import StatCard from "../../components/atoms/stat-card";
import FocusActivity from "../../components/molecules/focus-activity";
import PageHeading from "../../components/molecules/page-heading";

import { formatDuration } from "../../helpers/format-duration";

import { InsightsPageStyles } from "./styles";

function formatHour(hour: number) {
  const period = hour >= 12 ? "PM" : "AM";
  const formattedHour = hour % 12 || 12;

  return `${formattedHour}:00 ${period}`;
}

function InsightsPage() {
  const insights = useFocusInsights();

  const hasActivity = insights.totalSessions > 0;

  return (
    <InsightsPageStyles>
      <PageHeading
        eyebrow="UNDERSTAND YOUR RHYTHM"
        title="Focus Insights"
        description="Discover your productivity patterns and understand how you spend your focus time."
        aside={
          <div className="activity-badge">
            <span>ACTIVE DAYS</span>
            <strong>{insights.activeDays}</strong>
            <small>All time</small>
          </div>
        }
      />

      <section className="insights-grid">
        <StatCard
          label="Total Focus Time"
          value={formatDuration(insights.totalFocusTime)}
          description="Across all completed focus sessions"
          icon="◷"
          highlight
        />

        <StatCard
          label="Completed Sessions"
          value={insights.totalSessions}
          description="Total recorded focus sessions"
          icon="◎"
        />

        <StatCard
          label="Average Session"
          value={formatDuration(insights.averageSession)}
          description="Average time spent per session"
          icon="◴"
        />

        <StatCard
          label="Peak Focus Hour"
          value={hasActivity ? formatHour(insights.peakHour.hour) : "--"}
          description="Your most active session completion hour"
          icon="⌁"
        />
      </section>

      <FocusActivity activity={insights.dailyActivity} />

      <section className="highlights-grid">
        <StatCard
          label="Your Best Day"
          value={
            insights.bestDay.duration > 0
              ? insights.bestDay.day
              : "No activity yet"
          }
          description={
            insights.bestDay.duration > 0
              ? `${formatDuration(insights.bestDay.duration)} of focus during the last 7 days`
              : "Complete a focus session to discover your best day."
          }
          highlight
        />

        <StatCard
          label="Weekly Performance"
          value={formatDuration(insights.weeklyFocusTime)}
          description="Total focus time recorded during the last seven days"
        />
      </section>

      {!hasActivity && (
        <div className="empty-state">
          <h2>Your insights are waiting</h2>

          <p>
            Complete your first Pomodoro session to start discovering your focus
            patterns.
          </p>
        </div>
      )}
    </InsightsPageStyles>
  );
}

export default InsightsPage;
