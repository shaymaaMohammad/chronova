import { useCallback, useEffect, useRef, useState } from "react";

import { ENVIRONMENT } from "../environment";
import { getLocalStorage, setLocalStorage } from "../helpers/local-storage";

export interface Lap {
  id: number;
  totalTime: number;
  lapTime: number;
}

interface StopwatchData {
  time: number;
  laps: Lap[];
}

const DEFAULT_DATA: StopwatchData = {
  time: 0,
  laps: [],
};

function isValidLap(value: unknown): value is Lap {
  if (!value || typeof value !== "object") return false;

  const lap = value as Lap;

  return (
    Number.isInteger(lap.id) &&
    lap.id > 0 &&
    Number.isFinite(lap.totalTime) &&
    lap.totalTime >= 0 &&
    Number.isFinite(lap.lapTime) &&
    lap.lapTime >= 0
  );
}

function getSavedData(): StopwatchData {
  const savedData = getLocalStorage<unknown>(
    ENVIRONMENT.STORAGE_KEYS.STOPWATCH,
  );

  if (!savedData || typeof savedData !== "object") {
    return DEFAULT_DATA;
  }

  const data = savedData as Partial<StopwatchData>;

  if (
    typeof data.time !== "number" ||
    !Number.isFinite(data.time) ||
    data.time < 0
  ) {
    return DEFAULT_DATA;
  }

  const savedTime = data.time;

  const laps = Array.isArray(data.laps)
    ? data.laps.filter(
        (lap): lap is Lap => isValidLap(lap) && lap.totalTime <= savedTime,
      )
    : [];

  return {
    time: savedTime,
    laps,
  };
}

function useStopwatch() {
  const [savedData] = useState(getSavedData);

  const [time, setTime] = useState(savedData.time);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<Lap[]>(savedData.laps);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef(0);
  const elapsedTimeRef = useRef(savedData.time);

  const getCurrentTime = useCallback(() => {
    return elapsedTimeRef.current + (performance.now() - startTimeRef.current);
  }, []);

  const saveData = useCallback((currentTime: number, currentLaps: Lap[]) => {
    setLocalStorage(ENVIRONMENT.STORAGE_KEYS.STOPWATCH, {
      time: currentTime,
      laps: currentLaps,
    });
  }, []);

  const start = () => {
    if (intervalRef.current !== null) return;

    startTimeRef.current = performance.now();

    intervalRef.current = setInterval(() => {
      setTime(getCurrentTime());
    }, 10);

    setIsRunning(true);
  };

  const stop = () => {
    if (intervalRef.current === null) return;

    const currentTime = getCurrentTime();

    elapsedTimeRef.current = currentTime;
    setTime(currentTime);

    clearInterval(intervalRef.current);
    intervalRef.current = null;

    setIsRunning(false);
    saveData(currentTime, laps);
  };

  const addLap = () => {
    if (intervalRef.current === null) return;

    const currentTime = getCurrentTime();
    const previousLapTime = laps[laps.length - 1]?.totalTime ?? 0;

    const newLap: Lap = {
      id: (laps[laps.length - 1]?.id ?? 0) + 1,
      totalTime: currentTime,
      lapTime: currentTime - previousLapTime,
    };

    const updatedLaps = [...laps, newLap];

    setTime(currentTime);
    setLaps(updatedLaps);
    saveData(currentTime, updatedLaps);
  };

  const reset = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    startTimeRef.current = 0;
    elapsedTimeRef.current = 0;

    setTime(0);
    setIsRunning(false);
    setLaps([]);

    saveData(0, []);
  };

  useEffect(() => {
    if (!isRunning) return;

    const handlePageHide = () => {
      saveData(getCurrentTime(), laps);
    };

    window.addEventListener("pagehide", handlePageHide);

    return () => {
      window.removeEventListener("pagehide", handlePageHide);
    };
  }, [getCurrentTime, isRunning, laps, saveData]);

  useEffect(() => {
    if (!isRunning) {
      saveData(time, laps);
    }
  }, [time, laps, isRunning, saveData]);

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    time,
    isRunning,
    laps,
    start,
    stop,
    addLap,
    reset,
  };
}

export default useStopwatch;
