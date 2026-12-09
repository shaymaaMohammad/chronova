import { TimerDisplayStyles } from "./styles";

interface TimerDisplayProps {
  time: number;
  label?: string;
}

function TimerDisplay({ time, label = "STOPWATCH" }: TimerDisplayProps) {
  const totalCentiseconds = Math.floor(time / 10);

  const centiseconds = totalCentiseconds % 100;

  const totalSeconds = Math.floor(totalCentiseconds / 100);

  const seconds = totalSeconds % 60;

  const totalMinutes = Math.floor(totalSeconds / 60);

  const minutes = totalMinutes % 60;

  const hours = Math.floor(totalMinutes / 60);

  const formattedHours = String(hours).padStart(2, "0");
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");
  const formattedCentiseconds = String(centiseconds).padStart(2, "0");

  return (
    <TimerDisplayStyles>
      <span className="timer-label">{label}</span>

      <div
        className="timer-value"
        role="timer"
        aria-label={`${formattedHours} hours, ${formattedMinutes} minutes, ${formattedSeconds} seconds, ${formattedCentiseconds} centiseconds`}
      >
        {formattedHours}:{formattedMinutes}:{formattedSeconds}
        <span className="timer-fraction">.{formattedCentiseconds}</span>
      </div>
    </TimerDisplayStyles>
  );
}

export default TimerDisplay;
