import { useMemo, useState } from "react";

import { getFocusGoals, saveFocusGoals } from "../helpers/focus-goals";

import { getNextDayStart, getStartOfDay } from "../helpers/date-utils";

import useFocusSessions from "./useFocusSessions";

import type { FocusGoals } from "../types/goals.types";

function useFocusGoals() {
  const [goals, setGoals] = useState<FocusGoals>(getFocusGoals);

  const sessions = useFocusSessions();

  const progress = useMemo(() => {
    const today = new Date();

    const todayStart = getStartOfDay(today).getTime();
    const tomorrowStart = getNextDayStart(today).getTime();

    const weekStartDate = new Date(todayStart);

    weekStartDate.setDate(weekStartDate.getDate() - 6);

    const weekStart = weekStartDate.getTime();

    const todayFocusTime = sessions
      .filter((session) => {
        const completedAt = new Date(session.completedAt).getTime();

        return completedAt >= todayStart && completedAt < tomorrowStart;
      })
      .reduce((total, session) => total + session.duration, 0);

    const weeklyFocusTime = sessions
      .filter((session) => {
        const completedAt = new Date(session.completedAt).getTime();

        return completedAt >= weekStart && completedAt < tomorrowStart;
      })
      .reduce((total, session) => total + session.duration, 0);

    const dailyGoalMilliseconds = goals.dailyGoalMinutes * 60000;
    const weeklyGoalMilliseconds = goals.weeklyGoalMinutes * 60000;

    const dailyPercentage = Math.min(
      (todayFocusTime / dailyGoalMilliseconds) * 100,
      100,
    );

    const weeklyPercentage = Math.min(
      (weeklyFocusTime / weeklyGoalMilliseconds) * 100,
      100,
    );

    return {
      todayFocusTime,
      weeklyFocusTime,
      dailyPercentage,
      weeklyPercentage,
      dailyRemaining: Math.max(dailyGoalMilliseconds - todayFocusTime, 0),
      weeklyRemaining: Math.max(weeklyGoalMilliseconds - weeklyFocusTime, 0),
      isDailyCompleted: todayFocusTime >= dailyGoalMilliseconds,
      isWeeklyCompleted: weeklyFocusTime >= weeklyGoalMilliseconds,
    };
  }, [sessions, goals]);

  const updateGoals = (newGoals: FocusGoals) => {
    saveFocusGoals(newGoals);
    setGoals(newGoals);
  };

  return {
    goals,
    progress,
    updateGoals,
  };
}

export default useFocusGoals;
