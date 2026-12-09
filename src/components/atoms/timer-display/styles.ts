import styled from "styled-components";

export const TimerDisplayStyles = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);

  .timer-label {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
  }

  .timer-value {
    color: var(--color-text-primary);
    font-family: var(--font-mono);
    font-size: clamp(2.5rem, 9vw, 5.5rem);
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.06em;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .timer-fraction {
    color: var(--color-primary);
    font-size: 0.55em;
    letter-spacing: -0.04em;
  }

  @media (max-width: 480px) {
    .timer-value {
      font-size: clamp(2rem, 10vw, 3.5rem);
    }
  }
`;
