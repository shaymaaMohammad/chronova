import { ENVIRONMENT } from "../../environment";

import { getLocalStorage, setLocalStorage } from "../local-storage";

import type { FocusGoals } from "../../types/goals.types";

export const DEFAULT_GOALS: FocusGoals = {
  dailyGoalMinutes: 120,
  weeklyGoalMinutes: 720,
};

export function getFocusGoals(): FocusGoals {
  const savedGoals = getLocalStorage<FocusGoals>(
    ENVIRONMENT.STORAGE_KEYS.FOCUS_GOALS,
  );

  if (
    !savedGoals ||
    typeof savedGoals.dailyGoalMinutes !== "number" ||
    typeof savedGoals.weeklyGoalMinutes !== "number" ||
    !Number.isFinite(savedGoals.dailyGoalMinutes) ||
    !Number.isFinite(savedGoals.weeklyGoalMinutes) ||
    savedGoals.dailyGoalMinutes <= 0 ||
    savedGoals.weeklyGoalMinutes <= 0
  ) {
    return DEFAULT_GOALS;
  }

  return savedGoals;
}

export function saveFocusGoals(goals: FocusGoals) {
  setLocalStorage(ENVIRONMENT.STORAGE_KEYS.FOCUS_GOALS, goals);
}
