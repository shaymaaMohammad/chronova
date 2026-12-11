import { ENVIRONMENT } from "../../environment";
import { getLocalStorage, setLocalStorage } from "../local-storage";

import type { FocusSession } from "../../types/session.types";

const SESSION_UPDATED_EVENT = "chronova-session-updated";

export function getFocusSessions(): FocusSession[] {
  const savedSessions = getLocalStorage<unknown>(
    ENVIRONMENT.STORAGE_KEYS.FOCUS_SESSIONS,
  );

  if (!Array.isArray(savedSessions)) {
    return [];
  }

  return savedSessions.filter((session): session is FocusSession => {
    if (!session || typeof session !== "object") {
      return false;
    }

    const item = session as FocusSession;

    return (
      typeof item.id === "string" &&
      (item.type === "stopwatch" || item.type === "pomodoro") &&
      typeof item.duration === "number" &&
      Number.isFinite(item.duration) &&
      item.duration > 0 &&
      typeof item.completedAt === "string" &&
      !Number.isNaN(Date.parse(item.completedAt))
    );
  });
}

export function saveFocusSession(session: FocusSession) {
  const sessions = getFocusSessions();

  setLocalStorage(ENVIRONMENT.STORAGE_KEYS.FOCUS_SESSIONS, [
    ...sessions,
    session,
  ]);

  window.dispatchEvent(new Event(SESSION_UPDATED_EVENT));
}

export { SESSION_UPDATED_EVENT };
