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
    font-size: 5rem;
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

  @media (max-width: 1199px) {
    .timer-value {
      font-size: 4.5rem;
    }
  }

  @media (max-width: 991px) {
    .timer-value {
      font-size: 4rem;
    }
  }

  @media (max-width: 767px) {
    .timer-value {
      font-size: 3.5rem;
    }
  }

  @media (max-width: 575px) {
    .timer-value {
      font-size: 2.8rem;
    }

    .timer-label {
      letter-spacing: 0.12em;
    }
  }

  @media (max-width: 359px) {
    .timer-value {
      font-size: 2.35rem;
    }
  }
`;
