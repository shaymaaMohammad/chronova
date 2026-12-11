import styled from "styled-components";

export const AnalyticsPageStyles = styled.main`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);

  .date-label {
    min-width: 145px;
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
    padding: var(--space-md) var(--space-lg);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
  }

  .date-label span {
    color: var(--color-text-secondary);
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.1em;
  }

  .date-label strong {
    color: var(--color-text-primary);
    font-size: var(--font-xs);
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--space-md);
  }

  .analytics-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.6fr) minmax(260px, 1fr);
    gap: var(--space-md);
  }

  .analytics-card {
    min-width: 0;
    padding: var(--space-lg);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
  }

  .card-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-md);
  }

  .card-heading .eyebrow {
    display: block;
    margin-bottom: var(--space-xs);
    color: var(--color-primary);
    font-size: var(--font-xs);
    font-weight: 800;
    letter-spacing: 0.14em;
  }

  .card-heading h2 {
    color: var(--color-text-primary);
    font-size: var(--font-lg);
    font-weight: 700;
  }

  .card-meta {
    color: var(--color-text-secondary);
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.1em;
  }

  .weekly-chart {
    height: 210px;
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    align-items: end;
    gap: var(--space-md);
    padding-top: var(--space-xl);
  }

  .chart-column {
    min-width: 0;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    gap: var(--space-sm);
  }

  .bar-area {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding: 0 15%;
  }

  .chart-bar {
    width: 100%;
    max-width: 34px;
    min-height: 3px;
    background: var(--color-surface-light);
    border-radius: var(--radius-sm) var(--radius-sm) 3px 3px;
    transition: height 0.35s ease;
  }

  .chart-bar.active {
    background: var(--color-primary);
  }

  .bar-tooltip {
    position: absolute;
    top: -25px;
    color: var(--color-text-secondary);
    font-size: 0.6rem;
    white-space: nowrap;
    opacity: 0;
    transition: opacity var(--transition-fast);
  }

  .chart-column:hover .bar-tooltip {
    opacity: 1;
  }

  .chart-day {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
  }

  .chart-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-md);
    margin-top: var(--space-lg);
    padding-top: var(--space-md);
    border-top: 1px solid var(--color-border);
  }

  .chart-footer span {
    color: var(--color-text-secondary);
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.1em;
  }

  .chart-footer strong {
    color: var(--color-primary);
    font-size: var(--font-sm);
  }

  .distribution-total {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-xs);
    padding: var(--space-2xl) 0;
  }

  .distribution-total strong {
    color: var(--color-text-primary);
    font-family: var(--font-mono);
    font-size: 2.8rem;
  }

  .distribution-total span {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
  }

  .distribution-track {
    width: 100%;
    height: 10px;
    display: flex;
    overflow: hidden;
    background: var(--color-surface-light);
    border-radius: var(--radius-full);
  }

  .distribution-pomodoro {
    background: var(--color-primary);
  }

  .distribution-stopwatch {
    background: var(--color-success);
  }

  .distribution-legend {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    margin-top: var(--space-xl);
  }

  .distribution-legend > div {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
  }

  .distribution-legend strong {
    margin-inline-start: auto;
    color: var(--color-text-primary);
    font-family: var(--font-mono);
  }

  .legend-dot {
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
  }

  .pomodoro-dot {
    background: var(--color-primary);
  }

  .stopwatch-dot {
    background: var(--color-success);
  }

  .empty-analytics {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-md);
    padding: var(--space-3xl) var(--space-lg);
    text-align: center;
    background: var(--color-surface);
    border: 1px dashed var(--color-border);
    border-radius: var(--radius-md);
  }

  .empty-mark {
    color: var(--color-primary);
    font-size: var(--font-2xl);
  }

  .empty-analytics h2 {
    color: var(--color-text-primary);
    font-size: var(--font-lg);
  }

  .empty-analytics p {
    max-width: 420px;
    color: var(--color-text-secondary);
    font-size: var(--font-sm);
    line-height: 1.7;
  }

  @media (max-width: 1199px) {
    .stats-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .analytics-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 991px) {
    gap: var(--space-lg);
  }

  @media (max-width: 767px) {
    .date-label {
      width: 100%;
    }

    .analytics-card {
      padding: var(--space-md);
    }

    .weekly-chart {
      gap: var(--space-sm);
    }

    .chart-footer {
      align-items: flex-start;
      flex-direction: column;
    }
  }

  @media (max-width: 575px) {
    gap: var(--space-lg);

    .stats-grid {
      grid-template-columns: 1fr;
    }

    .analytics-card {
      padding: var(--space-md);
    }

    .weekly-chart {
      height: 170px;
      gap: var(--space-xs);
    }

    .chart-day {
      font-size: 0.65rem;
    }

    .distribution-total {
      padding: var(--space-xl) 0;
    }

    .distribution-total strong {
      font-size: 2.2rem;
    }

    .empty-analytics {
      padding: var(--space-xl) var(--space-md);
    }
  }
`;
