import { useState } from "react";
import type { FormEvent } from "react";

import useFocusGoals from "../../hooks/useFocusGoals";

import PageHeading from "../../components/molecules/page-heading";

import { formatDuration } from "../../helpers/format-duration";

import { FocusGoalsPageStyles } from "./styles";

function FocusGoalsPage() {
  const { goals, progress, updateGoals } = useFocusGoals();

  const [dailyInput, setDailyInput] = useState(String(goals.dailyGoalMinutes));

  const [weeklyInput, setWeeklyInput] = useState(
    String(goals.weeklyGoalMinutes / 60),
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const dailyGoalMinutes = Number(dailyInput);
    const weeklyGoalHours = Number(weeklyInput);

    if (
      !Number.isFinite(dailyGoalMinutes) ||
      !Number.isFinite(weeklyGoalHours) ||
      dailyGoalMinutes < 15 ||
      dailyGoalMinutes > 1440 ||
      weeklyGoalHours < 1 ||
      weeklyGoalHours > 168
    ) {
      return;
    }

    updateGoals({
      dailyGoalMinutes,
      weeklyGoalMinutes: weeklyGoalHours * 60,
    });
  };

  return (
    <FocusGoalsPageStyles>
      <PageHeading
        eyebrow="YOUR NEXT MILESTONE"
        title="Focus Goals"
        description="Set meaningful targets and build a more consistent focus routine."
        aside={
          <div className="goal-count">
            <span>ACTIVE GOALS</span>
            <strong>02</strong>
          </div>
        }
      />

      <section className="goals-grid">
        <article className="goal-card daily-card">
          <div className="goal-card-heading">
            <div>
              <span className="eyebrow">DAILY TARGET</span>
              <h2>Daily Focus</h2>
            </div>

            <span className="goal-icon">◷</span>
          </div>

          <div className="goal-progress-info">
            <strong>{formatDuration(progress.todayFocusTime)}</strong>

            <span>of {formatDuration(goals.dailyGoalMinutes * 60000)}</span>
          </div>

          <div
            className="progress-track"
            role="progressbar"
            aria-label="Daily focus progress"
            aria-valuenow={Math.round(progress.dailyPercentage)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="progress-fill daily-fill"
              style={{ width: `${progress.dailyPercentage}%` }}
            />
          </div>

          <div className="progress-footer">
            <span>{Math.round(progress.dailyPercentage)}% completed</span>

            <strong>
              {progress.isDailyCompleted
                ? "Goal completed!"
                : `${formatDuration(progress.dailyRemaining)} left`}
            </strong>
          </div>

          {progress.isDailyCompleted && (
            <p className="completion-message">
              You've reached your daily focus target. Great work!
            </p>
          )}
        </article>

        <article className="goal-card weekly-card">
          <div className="goal-card-heading">
            <div>
              <span className="eyebrow">WEEKLY TARGET</span>
              <h2>Weekly Focus</h2>
            </div>

            <span className="goal-icon">◴</span>
          </div>

          <div className="goal-progress-info">
            <strong>{formatDuration(progress.weeklyFocusTime)}</strong>

            <span>of {formatDuration(goals.weeklyGoalMinutes * 60000)}</span>
          </div>

          <div
            className="progress-track"
            role="progressbar"
            aria-label="Weekly focus progress"
            aria-valuenow={Math.round(progress.weeklyPercentage)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="progress-fill weekly-fill"
              style={{ width: `${progress.weeklyPercentage}%` }}
            />
          </div>

          <div className="progress-footer">
            <span>{Math.round(progress.weeklyPercentage)}% completed</span>

            <strong>
              {progress.isWeeklyCompleted
                ? "Goal completed!"
                : `${formatDuration(progress.weeklyRemaining)} left`}
            </strong>
          </div>

          {progress.isWeeklyCompleted && (
            <p className="completion-message">
              Weekly target achieved. Keep your momentum going!
            </p>
          )}
        </article>
      </section>

      <section className="goal-settings">
        <div className="settings-heading">
          <span className="eyebrow">PERSONALIZE YOUR ROUTINE</span>

          <h2>Goal Settings</h2>

          <p>Adjust your targets to match your productivity rhythm.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="settings-fields">
            <div className="form-group">
              <label htmlFor="daily-goal">
                Daily focus target
                <span>Minutes per day</span>
              </label>

              <input
                id="daily-goal"
                type="number"
                min="15"
                max="1440"
                step="15"
                value={dailyInput}
                onChange={(event) => setDailyInput(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="weekly-goal">
                Weekly focus target
                <span>Hours per week</span>
              </label>

              <input
                id="weekly-goal"
                type="number"
                min="1"
                max="168"
                step="0.5"
                value={weeklyInput}
                onChange={(event) => setWeeklyInput(event.target.value)}
                required
              />
            </div>
          </div>

          <div className="settings-footer">
            <p>Changes will be saved automatically after confirmation.</p>

            <button type="submit">Save Goals</button>
          </div>
        </form>
      </section>
    </FocusGoalsPageStyles>
  );
}

export default FocusGoalsPage;
