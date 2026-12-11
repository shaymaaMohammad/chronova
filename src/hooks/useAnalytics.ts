import { useMemo } from "react";

import useFocusSessions from "./useFocusSessions";

import {
  getNextDayStart,
  getLastSevenDays,
  getStartOfDay,
} from "../helpers/date-utils";

function useAnalytics() {
  const sessions = useFocusSessions();

  const analytics = useMemo(() => {
    const today = new Date();

    const todayStart = getStartOfDay(today).getTime();
    const tomorrowStart = getNextDayStart(today).getTime();

    const todaySessions = sessions.filter((session) => {
      const completedAt = new Date(session.completedAt).getTime();

      return completedAt >= todayStart && completedAt < tomorrowStart;
    });

    const todayFocusTime = todaySessions.reduce(
      (total, session) => total + session.duration,
      0,
    );

    const totalFocusTime = sessions.reduce(
      (total, session) => total + session.duration,
      0,
    );

    const totalSessions = sessions.length;

    const averageSessionTime =
      totalSessions > 0 ? totalFocusTime / totalSessions : 0;

    const pomodoroSessions = sessions.filter(
      (session) => session.type === "pomodoro",
    ).length;

    const stopwatchSessions = sessions.filter(
      (session) => session.type === "stopwatch",
    ).length;

    const weeklyActivity = getLastSevenDays(today).map((date) => {
      const dayStart = date.getTime();
      const nextDayStart = getNextDayStart(date).getTime();

      const daySessions = sessions.filter((session) => {
        const completedAt = new Date(session.completedAt).getTime();

        return completedAt >= dayStart && completedAt < nextDayStart;
      });

      const focusTime = daySessions.reduce(
        (total, session) => total + session.duration,
        0,
      );

      return {
        day: date.toLocaleDateString("en-US", {
          weekday: "short",
        }),
        focusTime,
        sessions: daySessions.length,
      };
    });

    const bestDay = weeklyActivity.reduce(
      (best, day) => (day.focusTime > best.focusTime ? day : best),
      weeklyActivity[0],
    );

    return {
      todayFocusTime,
      todaySessions: todaySessions.length,
      totalFocusTime,
      totalSessions,
      averageSessionTime,
      pomodoroSessions,
      stopwatchSessions,
      weeklyActivity,
      bestDay,
    };
  }, [sessions]);

  return analytics;
}

export default useAnalytics;
