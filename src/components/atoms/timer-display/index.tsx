import { formatTimer } from "../../../helpers/format-duration";

import { TimerDisplayStyles } from "./styles";

interface TimerDisplayProps {
  time: number;
  label?: string;
}

function TimerDisplay({ time, label = "STOPWATCH" }: TimerDisplayProps) {
  const [mainTime, fraction] = formatTimer(time).split(".");

  return (
    <TimerDisplayStyles>
      <span className="timer-label">{label}</span>

      <div
        className="timer-value"
        role="timer"
        aria-label={`${mainTime}.${fraction}`}
      >
        {mainTime}
        <span className="timer-fraction">.{fraction}</span>
      </div>
    </TimerDisplayStyles>
  );
}

export default TimerDisplay;
