import styled from "styled-components";

export const FocusGoalsPageStyles = styled.main`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);

  .settings-heading p {
    margin: 0;
    color: var(--color-text-secondary);
    font-size: var(--font-sm);
    line-height: 1.7;
  }

  .goal-count {
    min-width: 115px;
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
    padding: var(--space-md) var(--space-lg);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
  }

  .goal-count span {
    color: var(--color-text-secondary);
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.1em;
  }

  .goal-count strong {
    color: var(--color-primary);
    font-size: var(--font-xl);
  }

  .goals-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-md);
  }

  .goal-card,
  .goal-settings {
    min-width: 0;
    padding: var(--space-xl);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
  }

  .goal-card {
    display: flex;
    flex-direction: column;
    gap: var(--space-xl);
  }

  .goal-card-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-md);
  }

  .goal-card-heading h2,
  .settings-heading h2 {
    color: var(--color-text-primary);
    font-size: var(--font-lg);
    font-weight: 700;
  }

  .goal-icon {
    width: 42px;
    height: 42px;
    flex-shrink: 0;
    display: grid;
    place-items: center;
    color: var(--color-primary);
    background: var(--color-surface-light);
    border-radius: var(--radius-sm);
    font-size: var(--font-xl);
  }

  .goal-progress-info {
    display: flex;
    align-items: baseline;
    gap: var(--space-sm);
    flex-wrap: wrap;
  }

  .goal-progress-info strong {
    color: var(--color-text-primary);
    font-family: var(--font-mono);
    font-size: 2.5rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }

  .goal-progress-info span {
    color: var(--color-text-secondary);
    font-size: var(--font-sm);
  }

  .progress-track {
    width: 100%;
    height: 12px;
    overflow: hidden;
    background: var(--color-surface-light);
    border-radius: var(--radius-full);
  }

  .progress-fill {
    height: 100%;
    border-radius: inherit;
    transition: width 0.5s ease;
  }

  .daily-fill {
    background: var(--color-primary);
  }

  .weekly-fill {
    background: var(--color-success);
  }

  .progress-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-sm);
    flex-wrap: wrap;
  }

  .progress-footer span {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
  }

  .progress-footer strong {
    color: var(--color-primary);
    font-size: var(--font-xs);
  }

  .completion-message {
    padding: var(--space-sm);
    color: var(--color-success);
    background: rgba(105, 214, 165, 0.08);
    border-radius: var(--radius-sm);
    font-size: var(--font-xs);
    line-height: 1.6;
  }

  .goal-settings {
    display: flex;
    flex-direction: column;
    gap: var(--space-xl);
  }

  .settings-fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-lg);
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
  }

  .form-group label {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
    color: var(--color-text-primary);
    font-size: var(--font-sm);
    font-weight: 700;
  }

  .form-group label span {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
    font-weight: 400;
  }

  .form-group input {
    width: 100%;
    min-height: 48px;
    padding: 0 var(--space-md);
    color: var(--color-text-primary);
    background: var(--color-background);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    font: inherit;
    outline: none;
    transition: border-color var(--transition-fast);
  }

  .form-group input:focus {
    border-color: var(--color-primary);
  }

  .settings-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-md);
    padding-top: var(--space-lg);
    border-top: 1px solid var(--color-border);
  }

  .settings-footer p {
    margin: 0;
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
    line-height: 1.6;
  }

  .settings-footer button {
    min-height: 44px;
    padding: 0 var(--space-xl);
    color: var(--color-background);
    background: var(--color-primary);
    border: none;
    border-radius: var(--radius-sm);
    font-size: var(--font-sm);
    font-weight: 800;
    transition: background var(--transition-fast);
  }

  .settings-footer button:hover {
    background: var(--color-primary-hover);
  }

  @media (max-width: 1199px) {
    .goal-card,
    .goal-settings {
      padding: var(--space-lg);
    }

    .goal-progress-info strong {
      font-size: 2.2rem;
    }
  }

  @media (max-width: 991px) {
    .goals-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 767px) {
    .settings-fields {
      grid-template-columns: 1fr;
    }

    .goal-card {
      gap: var(--space-lg);
    }
  }

  @media (max-width: 575px) {
    gap: var(--space-lg);

    .goal-count {
      width: 100%;
    }

    .goal-card,
    .goal-settings {
      padding: var(--space-md);
    }

    .goal-progress-info strong {
      font-size: 1.8rem;
    }

    .settings-footer {
      align-items: stretch;
      flex-direction: column;
    }

    .settings-footer button {
      width: 100%;
    }
  }
`;
