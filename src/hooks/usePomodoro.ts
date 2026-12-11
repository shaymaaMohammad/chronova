import { useCallback, useEffect, useRef, useState } from "react";

import { ENVIRONMENT } from "../environment";
import { getLocalStorage, setLocalStorage } from "../helpers/local-storage";
import { saveFocusSession } from "../helpers/focus-sessions";

type PomodoroPhase = "focus" | "break";

interface PomodoroData {
  phase: PomodoroPhase;
  timeLeft: number;
}

const FOCUS_DURATION = 25 * 60 * 1000;
const BREAK_DURATION = 5 * 60 * 1000;

function getDuration(phase: PomodoroPhase) {
  return phase === "focus" ? FOCUS_DURATION : BREAK_DURATION;
}

function getSavedData(): PomodoroData {
  const savedData = getLocalStorage<unknown>(ENVIRONMENT.STORAGE_KEYS.POMODORO);

  if (!savedData || typeof savedData !== "object") {
    return {
      phase: "focus",
      timeLeft: FOCUS_DURATION,
    };
  }

  const data = savedData as Partial<PomodoroData>;
  const phase = data.phase;
  const timeLeft = data.timeLeft;

  if (phase !== "focus" && phase !== "break") {
    return {
      phase: "focus",
      timeLeft: FOCUS_DURATION,
    };
  }

  if (
    typeof timeLeft !== "number" ||
    !Number.isFinite(timeLeft) ||
    timeLeft < 0 ||
    timeLeft > getDuration(phase)
  ) {
    return {
      phase: "focus",
      timeLeft: FOCUS_DURATION,
    };
  }

  return { phase, timeLeft };
}

function usePomodoro() {
  const [savedData] = useState(getSavedData);

  const [phase, setPhase] = useState<PomodoroPhase>(savedData.phase);
  const [timeLeft, setTimeLeft] = useState(savedData.timeLeft);
  const [isRunning, setIsRunning] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const endTimeRef = useRef(0);
  const timeLeftRef = useRef(savedData.timeLeft);
  const phaseRef = useRef<PomodoroPhase>(savedData.phase);

  const saveData = useCallback(
    (currentPhase: PomodoroPhase, remainingTime: number) => {
      setLocalStorage(ENVIRONMENT.STORAGE_KEYS.POMODORO, {
        phase: currentPhase,
        timeLeft: remainingTime,
      });
    },
    [],
  );

  const updatePhase = () => {
    const completedPhase = phaseRef.current;

    if (completedPhase === "focus") {
      saveFocusSession({
        id: crypto.randomUUID(),
        type: "pomodoro",
        duration: FOCUS_DURATION,
        completedAt: new Date().toISOString(),
      });
    }

    const nextPhase = completedPhase === "focus" ? "break" : "focus";
    const nextDuration = getDuration(nextPhase);

    phaseRef.current = nextPhase;
    timeLeftRef.current = nextDuration;
    endTimeRef.current = performance.now() + nextDuration;

    setPhase(nextPhase);
    setTimeLeft(nextDuration);

    saveData(nextPhase, nextDuration);
  };

  const start = () => {
    if (intervalRef.current !== null) return;

    endTimeRef.current = performance.now() + timeLeftRef.current;

    intervalRef.current = setInterval(() => {
      const remainingTime = endTimeRef.current - performance.now();

      if (remainingTime <= 0) {
        updatePhase();
        return;
      }

      timeLeftRef.current = remainingTime;
      setTimeLeft(remainingTime);
    }, 100);

    setIsRunning(true);
  };

  const pause = () => {
    if (intervalRef.current === null) return;

    const remainingTime = endTimeRef.current - performance.now();

    if (remainingTime <= 0) {
      updatePhase();
    } else {
      timeLeftRef.current = remainingTime;
      setTimeLeft(remainingTime);
      saveData(phaseRef.current, remainingTime);
    }

    clearInterval(intervalRef.current);
    intervalRef.current = null;

    setIsRunning(false);
  };

  const reset = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    phaseRef.current = "focus";
    timeLeftRef.current = FOCUS_DURATION;
    endTimeRef.current = 0;

    setPhase("focus");
    setTimeLeft(FOCUS_DURATION);
    setIsRunning(false);

    saveData("focus", FOCUS_DURATION);
  };

  useEffect(() => {
    if (!isRunning) return;

    const handlePageHide = () => {
      const remainingTime = Math.max(0, endTimeRef.current - performance.now());

      saveData(phaseRef.current, remainingTime);
    };

    window.addEventListener("pagehide", handlePageHide);

    return () => {
      window.removeEventListener("pagehide", handlePageHide);
    };
  }, [isRunning, saveData]);

  useEffect(() => {
    if (!isRunning) {
      saveData(phase, timeLeft);
    }
  }, [phase, timeLeft, isRunning, saveData]);

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    phase,
    timeLeft,
    phaseDuration: getDuration(phase),
    isRunning,
    start,
    pause,
    reset,
  };
}

export default usePomodoro;
