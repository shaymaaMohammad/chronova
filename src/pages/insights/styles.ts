import styled from "styled-components";

export const InsightsPageStyles = styled.main`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);

  .activity-badge {
    min-width: 120px;
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
    padding: var(--space-md) var(--space-lg);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
  }

  .activity-badge span,
  .activity-badge small {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
  }

  .activity-badge strong {
    color: var(--color-primary);
    font-size: var(--font-xl);
  }

  .insights-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--space-md);
  }

  .highlights-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-md);
  }

  .empty-state {
    padding: var(--space-xl);
    text-align: center;
    background: var(--color-surface);
    border: 1px dashed var(--color-border);
    border-radius: var(--radius-md);
  }

  .empty-state h2 {
    margin-bottom: var(--space-sm);
    color: var(--color-text-primary);
    font-size: var(--font-lg);
  }

  .empty-state p {
    margin: 0;
    color: var(--color-text-secondary);
    font-size: var(--font-sm);
    line-height: 1.7;
  }

  @media (max-width: 1199px) {
    .insights-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 991px) {
    gap: var(--space-lg);
  }

  @media (max-width: 767px) {
    .activity-badge {
      width: 100%;
    }
  }

  @media (max-width: 575px) {
    .insights-grid,
    .highlights-grid {
      grid-template-columns: 1fr;
    }

    .empty-state {
      padding: var(--space-lg) var(--space-md);
    }
  }
`;
