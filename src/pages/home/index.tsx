import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

import { HomePageStyles } from "./styles";

import TimerDisplay from "../../components/atoms/timer-display";
import Button from "../../components/atoms/button";

import StopwatchControls from "../../components/molecules/stopwatch-controls";
import TimerModeSelector from "../../components/molecules/timer-mode-selector";
import LapHistory from "../../components/molecules/lap-history";

import type { TimerMode } from "../../components/molecules/timer-mode-selector";

import useStopwatch from "../../hooks/useStopwatch";
import usePomodoro from "../../hooks/usePomodoro";

import SpecialMoments from "../../components/organisms/special-moments";

function Home() {
  const [mode, setMode] = useState<TimerMode>("stopwatch");

  const stopwatch = useStopwatch();
  const pomodoro = usePomodoro();

  const previousPhaseRef = useRef(pomodoro.phase);

  useEffect(() => {
    if (previousPhaseRef.current === pomodoro.phase) return;

    if (pomodoro.phase === "break") {
      toast.success("Focus session completed! Time for a break.");
    } else {
      toast.info("Break completed! Time to focus again.");
    }

    previousPhaseRef.current = pomodoro.phase;
  }, [pomodoro.phase]);

  const handleModeChange = (newMode: TimerMode) => {
    if (newMode === mode) return;

    previousPhaseRef.current = "focus";

    stopwatch.reset();
    pomodoro.reset();

    setMode(newMode);
  };

  const handlePomodoroReset = () => {
    previousPhaseRef.current = "focus";
    pomodoro.reset();
  };

  const isStopwatch = mode === "stopwatch";

  const currentTime = isStopwatch ? stopwatch.time : pomodoro.timeLeft;

  const isRunning = isStopwatch ? stopwatch.isRunning : pomodoro.isRunning;

  const progress = isStopwatch
    ? 0
    : Math.min(
        100,
        Math.max(
          0,
          ((pomodoro.phaseDuration - pomodoro.timeLeft) /
            pomodoro.phaseDuration) *
            100,
        ),
      );

  return (
    <HomePageStyles>
      <main className="stopwatch-section">
        <div className="section-heading">
          <span className="section-indicator" />

          <span>{isStopwatch ? "STOPWATCH" : "POMODORO TIMER"}</span>
        </div>

        <div className="timer-card">
          <TimerModeSelector mode={mode} onChange={handleModeChange} />

          {!isStopwatch && (
            <div className="pomodoro-phase">
              <span className="phase-label">
                {pomodoro.phase === "focus" ? "FOCUS SESSION" : "SHORT BREAK"}
              </span>

              <span className="phase-description">
                {pomodoro.phase === "focus"
                  ? "Stay focused. Make every minute count."
                  : "Take a breath. Recharge your energy."}
              </span>
            </div>
          )}

          <SpecialMoments />

          <TimerDisplay
            time={currentTime}
            label={isStopwatch ? "ELAPSED TIME" : "TIME REMAINING"}
          />

          {!isStopwatch && (
            <div className="session-progress">
              <div
                className="progress-track"
                role="progressbar"
                aria-label="Pomodoro session progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.floor(progress)}
              >
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="progress-labels">
                <span>SESSION PROGRESS</span>
                <span>{Math.floor(progress)}%</span>
              </div>
            </div>
          )}

          <div className="timer-status">
            <span className={isRunning ? "status-dot running" : "status-dot"} />

            <span>
              {isRunning
                ? "TRACKING TIME"
                : isStopwatch
                  ? "READY TO FOCUS"
                  : "SESSION PAUSED"}
            </span>
          </div>

          {isStopwatch ? (
            <StopwatchControls
              isRunning={stopwatch.isRunning}
              onStart={stopwatch.start}
              onStop={stopwatch.stop}
              onLap={stopwatch.addLap}
              onReset={stopwatch.reset}
            />
          ) : (
            <div className="pomodoro-controls">
              <Button
                variant="primary"
                onClick={isRunning ? pomodoro.pause : pomodoro.start}
              >
                {isRunning ? "Pause" : "Start Focus"}
              </Button>

              <Button variant="secondary" onClick={handlePomodoroReset}>
                Reset
              </Button>
            </div>
          )}
        </div>

        {isStopwatch && <LapHistory laps={stopwatch.laps} />}
      </main>

      <footer className="page-footer">
        <span>PRECISION IN EVERY SECOND.</span>
        <span>CHRONOVA © 2026</span>
      </footer>
    </HomePageStyles>
  );
}

export default Home;
