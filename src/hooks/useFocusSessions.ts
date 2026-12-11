import { useEffect, useState } from "react";

import {
  getFocusSessions,
  SESSION_UPDATED_EVENT,
} from "../helpers/focus-sessions";

import type { FocusSession } from "../types/session.types";

function useFocusSessions() {
  const [sessions, setSessions] = useState<FocusSession[]>(getFocusSessions);

  useEffect(() => {
    const updateSessions = () => {
      setSessions(getFocusSessions());
    };

    window.addEventListener(SESSION_UPDATED_EVENT, updateSessions);

    return () => {
      window.removeEventListener(SESSION_UPDATED_EVENT, updateSessions);
    };
  }, []);

  return sessions;
}

export default useFocusSessions;
