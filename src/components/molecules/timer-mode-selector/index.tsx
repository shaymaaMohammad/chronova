import Button from "../../atoms/button";

import { TimerModeSelectorStyles } from "./styles";

export type TimerMode = "stopwatch" | "pomodoro";

interface TimerModeSelectorProps {
  mode: TimerMode;
  onChange: (mode: TimerMode) => void;
}

function TimerModeSelector({ mode, onChange }: TimerModeSelectorProps) {
  return (
    <TimerModeSelectorStyles>
      <Button
        className="mode-button"
        variant={mode === "stopwatch" ? "primary" : "ghost"}
        aria-pressed={mode === "stopwatch"}
        onClick={() => onChange("stopwatch")}
      >
        STOPWATCH
      </Button>

      <Button
        className="mode-button"
        variant={mode === "pomodoro" ? "primary" : "ghost"}
        aria-pressed={mode === "pomodoro"}
        onClick={() => onChange("pomodoro")}
      >
        POMODORO
      </Button>
    </TimerModeSelectorStyles>
  );
}

export default TimerModeSelector;
