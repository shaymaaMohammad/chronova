import styled from "styled-components";

export const HomePageStyles = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: var(--space-xl) var(--space-2xl);
  background: var(--color-background);

  .page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: var(--space-lg);
    border-bottom: 1px solid var(--color-border);
  }

  .brand {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    color: var(--color-text-primary);
    font-size: var(--font-md);
    font-weight: 800;
    letter-spacing: 0.12em;
  }

  .brand-dot {
    width: 9px;
    height: 9px;
    border-radius: var(--radius-full);
    background: var(--color-primary);
    box-shadow: 0 0 12px var(--color-primary);
  }

  .header-label,
  .page-footer {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
    font-weight: 600;
    letter-spacing: 0.12em;
  }

  .stopwatch-section {
    width: 100%;
    max-width: 760px;
    margin: auto;
    padding: var(--space-3xl) 0;
  }

  .section-heading {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-sm);
    margin-bottom: var(--space-lg);

    color: var(--color-primary);
    font-size: var(--font-xs);
    font-weight: 700;
    letter-spacing: 0.2em;
  }

  .section-indicator {
    width: 7px;
    height: 7px;
    border-radius: var(--radius-full);
    background: var(--color-primary);
  }

  .timer-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-xl);
    padding: var(--space-3xl) var(--space-xl);

    background:
      radial-gradient(
        ellipse at 50% 0%,
        rgba(197, 243, 107, 0.07),
        transparent 65%
      ),
      var(--color-surface);

    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);

    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.18);
  }

  .timer-status {
    display: flex;
    align-items: center;
    gap: var(--space-sm);

    color: var(--color-text-secondary);
    font-size: var(--font-xs);
    font-weight: 700;
    letter-spacing: 0.12em;
  }

  .status-dot {
    width: 7px;
    height: 7px;
    border-radius: var(--radius-full);
    background: var(--color-text-secondary);
  }

  .status-dot.running {
    background: var(--color-success);
    box-shadow: 0 0 10px var(--color-success);
  }

  .session-progress {
    width: 100%;
    max-width: 420px;
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
  }

  .progress-track {
    width: 100%;
    height: 6px;
    overflow: hidden;
    background: var(--color-surface-light);
    border-radius: var(--radius-full);
  }

  .progress-fill {
    height: 100%;
    background: var(--color-primary);
    border-radius: var(--radius-full);
    transition: width 0.3s ease;
  }

  .progress-labels {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: var(--color-text-secondary);
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.1em;
  }

  .laps-section {
    margin-top: var(--space-2xl);
  }

  .laps-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: var(--space-lg);
  }

  .section-caption {
    display: block;
    margin-bottom: var(--space-xs);
    color: var(--color-primary);
    font-size: var(--font-xs);
    font-weight: 700;
    letter-spacing: 0.15em;
  }

  .laps-header h2 {
    color: var(--color-text-primary);
    font-size: var(--font-lg);
    font-weight: 700;
  }

  .laps-count {
    padding: var(--space-xs) var(--space-sm);
    color: var(--color-text-secondary);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-full);
    font-family: var(--font-mono);
    font-size: var(--font-xs);
  }

  .empty-laps {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-sm);
    padding: var(--space-2xl);

    background: var(--color-surface);
    border: 1px dashed var(--color-border);
    border-radius: var(--radius-md);
    text-align: center;
  }

  .empty-icon {
    color: var(--color-primary);
    font-size: var(--font-2xl);
  }

  .empty-laps p {
    color: var(--color-text-primary);
    font-size: var(--font-sm);
    font-weight: 600;
  }

  .empty-laps > span:last-child {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
  }

  .lap-highlights {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-md);
    margin-bottom: var(--space-lg);
  }

  .highlight-card {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
    padding: var(--space-lg);

    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
  }

  .highlight-card.fastest {
    border-left: 3px solid var(--color-success);
  }

  .highlight-card.slowest {
    border-left: 3px solid var(--color-danger);
  }

  .highlight-label {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
    font-weight: 700;
    letter-spacing: 0.12em;
  }

  .highlight-card strong {
    font-family: var(--font-mono);
    font-size: var(--font-lg);
    font-weight: 700;
  }

  .highlight-card.fastest strong {
    color: var(--color-success);
  }

  .highlight-card.slowest strong {
    color: var(--color-danger);
  }

  .highlight-card > span:last-child {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
  }

  .laps-table {
    overflow: hidden;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
  }

  .laps-table-header,
  .lap-row {
    display: grid;
    grid-template-columns: 1fr 1.2fr 1.2fr;
    align-items: center;
    gap: var(--space-sm);
    padding: var(--space-lg);
  }

  .laps-table-header {
    color: var(--color-text-secondary);
    background: var(--color-surface-light);
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.1em;
  }

  .lap-row {
    border-top: 1px solid var(--color-border);
    transition: background var(--transition-fast);
  }

  .lap-row:hover {
    background: var(--color-surface-light);
  }

  .lap-number {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-sm);

    color: var(--color-text-primary);
    font-size: var(--font-sm);
    font-weight: 700;
  }

  .lap-time,
  .lap-total {
    font-family: var(--font-mono);
    font-size: var(--font-xs);
    font-weight: 700;
    white-space: nowrap;
  }

  .lap-time {
    color: var(--color-text-primary);
  }

  .lap-total {
    color: var(--color-text-secondary);
  }

  .lap-row.fastest {
    background: rgba(105, 214, 165, 0.05);
  }

  .lap-row.fastest .lap-time {
    color: var(--color-success);
  }

  .lap-row.slowest {
    background: rgba(242, 139, 130, 0.05);
  }

  .lap-row.slowest .lap-time {
    color: var(--color-danger);
  }

  .lap-badge {
    padding: 3px 6px;
    border-radius: var(--radius-full);
    font-size: 0.55rem;
    letter-spacing: 0.05em;
  }

  .fastest .lap-badge {
    color: var(--color-success);
    background: rgba(105, 214, 165, 0.12);
  }

  .slowest .lap-badge {
    color: var(--color-danger);
    background: rgba(242, 139, 130, 0.12);
  }

  .page-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-md);
    padding-top: var(--space-lg);
    border-top: 1px solid var(--color-border);
  }

  .pomodoro-phase {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-xs);
    text-align: center;
  }

  .phase-label {
    color: var(--color-primary);
    font-size: var(--font-sm);
    font-weight: 800;
    letter-spacing: 0.15em;
  }

  .phase-description {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
  }

  .pomodoro-controls {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-md);
  }

  @media (max-width: 380px) {
    .pomodoro-controls {
      width: 100%;
    }

    .pomodoro-controls button {
      flex: 1;
      min-width: 0;
    }
  }

  @media (max-width: 600px) {
    padding: var(--space-lg) var(--space-md);

    .header-label {
      font-size: 0.6rem;
    }

    .stopwatch-section {
      padding: var(--space-2xl) 0;
    }

    .timer-card {
      padding: var(--space-2xl) var(--space-md);
      gap: var(--space-lg);
    }

    .lap-highlights {
      gap: var(--space-sm);
    }

    .highlight-card {
      padding: var(--space-md);
    }

    .highlight-card strong {
      font-size: var(--font-md);
    }

    .laps-table-header,
    .lap-row {
      padding: var(--space-md) var(--space-sm);
      gap: var(--space-xs);
    }

    .laps-table-header {
      font-size: 0.55rem;
    }

    .lap-time,
    .lap-total {
      font-size: 0.65rem;
    }

    .lap-number {
      font-size: var(--font-xs);
    }

    .lap-badge {
      font-size: 0.45rem;
    }

    .page-footer {
      flex-direction: column;
      text-align: center;
    }
  }

  @media (max-width: 360px) {
    .laps-table-header,
    .lap-row {
      grid-template-columns: 0.8fr 1.2fr 1.2fr;
    }

    .lap-badge {
      display: none;
    }
  }
`;
