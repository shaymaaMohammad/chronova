import Button from "../../atoms/button";

import { StopwatchControlsStyles } from "./styles";

interface StopwatchControlsProps {
  isRunning: boolean;
  onStart: () => void;
  onStop: () => void;
  onLap: () => void;
  onReset: () => void;
}

function StopwatchControls({
  isRunning,
  onStart,
  onStop,
  onLap,
  onReset,
}: StopwatchControlsProps) {
  return (
    <StopwatchControlsStyles>
      {isRunning ? (
        <Button className="control-button" variant="secondary" onClick={onStop}>
          Stop
        </Button>
      ) : (
        <Button className="control-button" variant="primary" onClick={onStart}>
          Start
        </Button>
      )}

      <Button
        className="control-button"
        variant="secondary"
        onClick={onLap}
        disabled={!isRunning}
      >
        Lap
      </Button>

      <Button
        className="control-button reset-button"
        variant="ghost"
        onClick={onReset}
      >
        Reset
      </Button>
    </StopwatchControlsStyles>
  );
}

export default StopwatchControls;
