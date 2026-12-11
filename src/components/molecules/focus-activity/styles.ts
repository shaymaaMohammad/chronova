import styled from "styled-components";

export const FocusActivityStyles = styled.section`
  width: 100%;
  min-width: 0;

  padding: var(--space-lg);

  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);

  .activity-chart {
    height: 190px;

    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--space-md);

    padding-top: var(--space-lg);
  }

  .activity-column {
    min-width: 0;
    height: 100%;

    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    gap: var(--space-sm);
  }

  .bar-area {
    position: relative;

    width: 100%;
    height: 100%;

    display: flex;
    align-items: flex-end;
    justify-content: center;
  }

  .activity-bar {
    width: 34px;
    max-width: 100%;

    border-radius: 7px 7px 3px 3px;
    background: var(--color-border);

    transition: height 0.3s ease;
  }

  .activity-bar.active {
    background: var(--color-primary);
  }

  .bar-tooltip {
    position: absolute;
    bottom: 100%;

    margin-bottom: var(--space-xs);

    color: var(--color-text-primary);
    font-size: 0.68rem;
    white-space: nowrap;
  }

  .activity-day {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
  }

  @media (max-width: 767px) {
    padding: var(--space-md);

    .activity-chart {
      gap: var(--space-sm);
    }
  }

  @media (max-width: 575px) {
    .activity-chart {
      height: 160px;
      gap: var(--space-xs);
    }

    .activity-bar {
      width: 22px;
    }

    .activity-day {
      font-size: 0.65rem;
    }

    .bar-tooltip {
      font-size: 0.58rem;
    }
  }
`;
