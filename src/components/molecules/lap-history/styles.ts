import styled from "styled-components";

export const LapHistoryStyles = styled.section`
  width: 100%;
  min-width: 0;

  display: flex;
  flex-direction: column;
  gap: var(--space-lg);

  .laps-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--space-md);
  }

  .section-caption {
    color: var(--color-primary);
    font-size: var(--font-xs);
    font-weight: 700;
    letter-spacing: 0.15em;
    margin-top: var(--space-lg);
  }

  .laps-header h2 {
    margin-top: var(--space-xs);
    color: var(--color-text-primary);
    font-size: var(--font-xl);
    font-weight: 700;
  }

  .laps-count {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
    font-weight: 700;
    letter-spacing: 0.1em;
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
    font-size: 30px;
  }

  .empty-laps p {
    margin: 0;
    color: var(--color-text-primary);
    font-weight: 700;
  }

  .empty-laps > span:last-child {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
  }

  .lap-highlights {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-md);
  }

  .highlight-card {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);

    padding: var(--space-lg);

    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
  }

  .highlight-card.fastest {
    border-color: var(--color-success);
  }

  .highlight-card.slowest {
    border-color: var(--color-danger);
  }

  .highlight-label,
  .highlight-card > span:last-child {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
    font-weight: 700;
    letter-spacing: 0.1em;
  }

  .highlight-card strong {
    color: var(--color-text-primary);
    font-family: var(--font-mono);
    font-size: var(--font-lg);
    font-variant-numeric: tabular-nums;
  }

  .highlight-card.fastest strong {
    color: var(--color-success);
  }

  .highlight-card.slowest strong {
    color: var(--color-danger);
  }

  .laps-table {
    width: 100%;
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

    padding: var(--space-md) var(--space-lg);
  }

  .laps-table-header {
    color: var(--color-text-secondary);
    background: var(--color-surface-light);

    font-size: var(--font-xs);
    font-weight: 700;
    letter-spacing: 0.08em;
  }

  .lap-row {
    border-top: 1px solid var(--color-border);
    transition: background var(--transition-fast);
  }

  .lap-row:hover {
    background: var(--color-surface-light);
  }

  .lap-number {
    min-width: 0;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--space-sm);

    color: var(--color-text-primary);
    font-size: var(--font-sm);
    font-weight: 700;
  }

  .lap-time,
  .lap-total {
    color: var(--color-text-primary);
    font-family: var(--font-mono);
    font-size: var(--font-sm);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .lap-badge {
    padding: 4px 6px;
    border-radius: var(--radius-sm);

    color: var(--color-background);
    background: var(--color-success);

    font-size: 9px;
    font-weight: 800;
  }

  .lap-row.slowest .lap-badge {
    background: var(--color-danger);
  }

  .lap-row.fastest {
    background: rgba(105, 214, 165, 0.04);
  }

  .lap-row.slowest {
    background: rgba(242, 139, 130, 0.04);
  }

  .lap-row.fastest .lap-time {
    color: var(--color-success);
  }

  .lap-row.slowest .lap-time {
    color: var(--color-danger);
  }

  @media (max-width: 767px) {
    .laps-table-header,
    .lap-row {
      padding: var(--space-md);
    }
  }

  @media (max-width: 575px) {
    .lap-highlights {
      grid-template-columns: 1fr;
    }

    .laps-table-header,
    .lap-row {
      grid-template-columns: 0.8fr 1.2fr 1.2fr;
      gap: var(--space-xs);
      padding: var(--space-sm);
    }

    .laps-table-header {
      font-size: 0.6rem;
    }

    .lap-time,
    .lap-total {
      font-size: 0.65rem;
    }

    .lap-number {
      font-size: var(--font-xs);
    }

    .lap-badge {
      display: none;
    }
  }
`;
