import { useEffect, useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { HomePageStyles } from "./styles";

import TimerDisplay from "../../components/atoms/timer-display";
import StopwatchControls from "../../components/molecules/stopwatch-controls";
import TimerModeSelector from "../../components/molecules/timer-mode-selector";
import Button from "../../components/atoms/button";

import type { TimerMode } from "../../components/molecules/timer-mode-selector";

import useStopwatch from "../../hooks/useStopwatch";
import usePomodoro from "../../hooks/usePomodoro";
import SpecialMoments from "../../components/organisms/special-moments";

function formatTime(time: number) {
  const totalCentiseconds = Math.floor(Math.max(0, time) / 10);
  const centiseconds = totalCentiseconds % 100;

  const totalSeconds = Math.floor(totalCentiseconds / 100);
  const seconds = totalSeconds % 60;

  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60);

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(2, "0")}`;
}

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

  const fastestLap = stopwatch.laps.reduce(
    (fastest, lap) =>
      !fastest || lap.lapTime < fastest.lapTime ? lap : fastest,
    stopwatch.laps[0] ?? null,
  );

  const slowestLap = stopwatch.laps.reduce(
    (slowest, lap) =>
      !slowest || lap.lapTime > slowest.lapTime ? lap : slowest,
    stopwatch.laps[0] ?? null,
  );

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
      <header className="page-header">
        <div className="brand">
          <span className="brand-dot"></span>
          <span>CHRONOVA</span>
        </div>

        <span className="header-label">PERSONAL TIME STUDIO</span>
      </header>

      <main className="stopwatch-section">
        <div className="section-heading">
          <span className="section-indicator"></span>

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
            <span
              className={isRunning ? "status-dot running" : "status-dot"}
            ></span>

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

        {isStopwatch && (
          <section className="laps-section">
            <div className="laps-header">
              <div>
                <span className="section-caption">PERFORMANCE</span>

                <h2>Lap History</h2>
              </div>

              <span className="laps-count">
                {String(stopwatch.laps.length).padStart(2, "0")} LAPS
              </span>
            </div>

            {stopwatch.laps.length === 0 ? (
              <div className="empty-laps">
                <span className="empty-icon">◎</span>

                <p>No laps recorded yet</p>

                <span>Your performance history will appear here.</span>
              </div>
            ) : (
              <>
                {stopwatch.laps.length >= 2 && (
                  <div className="lap-highlights">
                    <div className="highlight-card fastest">
                      <span className="highlight-label">FASTEST LAP</span>

                      <strong>{formatTime(fastestLap?.lapTime ?? 0)}</strong>

                      <span>
                        LAP {String(fastestLap?.id ?? 0).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="highlight-card slowest">
                      <span className="highlight-label">SLOWEST LAP</span>

                      <strong>{formatTime(slowestLap?.lapTime ?? 0)}</strong>

                      <span>
                        LAP {String(slowestLap?.id ?? 0).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                )}

                <div className="laps-table">
                  <div className="laps-table-header">
                    <span>LAP</span>
                    <span>LAP TIME</span>
                    <span>TOTAL TIME</span>
                  </div>

                  {stopwatch.laps.map((lap) => {
                    const isFastest =
                      stopwatch.laps.length >= 2 && lap.id === fastestLap?.id;

                    const isSlowest =
                      stopwatch.laps.length >= 2 && lap.id === slowestLap?.id;

                    return (
                      <div
                        className={`lap-row ${isFastest ? "fastest" : ""} ${isSlowest ? "slowest" : ""}`}
                        key={lap.id}
                      >
                        <span className="lap-number">
                          {String(lap.id).padStart(2, "0")}

                          {isFastest && (
                            <span className="lap-badge">FASTEST</span>
                          )}

                          {isSlowest && (
                            <span className="lap-badge">SLOWEST</span>
                          )}
                        </span>

                        <span className="lap-time">
                          {formatTime(lap.lapTime)}
                        </span>

                        <span className="lap-total">
                          {formatTime(lap.totalTime)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </section>
        )}
      </main>

      <footer className="page-footer">
        <span>PRECISION IN EVERY SECOND.</span>
        <span>CHRONOVA © 2026</span>
      </footer>

      <ToastContainer
        position="top-right"
        autoClose={4000}
        theme="dark"
        newestOnTop
      />
    </HomePageStyles>
  );
}

export default Home;
