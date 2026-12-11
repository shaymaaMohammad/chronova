import { useMemo } from "react";

import useFocusSessions from "./useFocusSessions";

import { getDateKey, getLastSevenDays } from "../helpers/date-utils";

function useFocusInsights() {
  const sessions = useFocusSessions();

  const insights = useMemo(() => {
    const validSessions = sessions.filter((session) => {
      return (
        Number.isFinite(session.duration) &&
        session.duration > 0 &&
        !Number.isNaN(new Date(session.completedAt).getTime())
      );
    });

    const totalFocusTime = validSessions.reduce(
      (total, session) => total + session.duration,
      0,
    );

    const totalSessions = validSessions.length;

    const averageSession =
      totalSessions > 0 ? totalFocusTime / totalSessions : 0;

    const dailyActivity = getLastSevenDays().map((date) => {
      const dateKey = getDateKey(date);

      const duration = validSessions
        .filter((session) => {
          return getDateKey(new Date(session.completedAt)) === dateKey;
        })
        .reduce((total, session) => total + session.duration, 0);

      return {
        day: date.toLocaleDateString("en-US", {
          weekday: "short",
        }),
        date: dateKey,
        duration,
      };
    });

    const bestDay = dailyActivity.reduce(
      (best, current) => (current.duration > best.duration ? current : best),
      dailyActivity[0],
    );

    const hourlyActivity = Array.from({ length: 24 }, (_, hour) => {
      const duration = validSessions
        .filter((session) => {
          return new Date(session.completedAt).getHours() === hour;
        })
        .reduce((total, session) => total + session.duration, 0);

      return {
        hour,
        duration,
      };
    });

    const peakHour = hourlyActivity.reduce(
      (best, current) => (current.duration > best.duration ? current : best),
      hourlyActivity[0],
    );

    const activeDays = new Set(
      validSessions.map((session) => getDateKey(new Date(session.completedAt))),
    ).size;

    const weeklyFocusTime = dailyActivity.reduce(
      (total, day) => total + day.duration,
      0,
    );

    return {
      totalFocusTime,
      totalSessions,
      averageSession,
      dailyActivity,
      bestDay,
      peakHour,
      activeDays,
      weeklyFocusTime,
    };
  }, [sessions]);

  return insights;
}

export default useFocusInsights;
