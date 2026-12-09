import styled from "styled-components";

export const SpecialMomentsStyles = styled.div`
  .special-moments-button {
    width: 100%;
    max-width: 350px;
    min-height: 76px;
    padding: var(--space-md) var(--space-lg);

    display: flex;
    align-items: center;
    gap: var(--space-md);

    color: var(--color-text-primary);
    background: var(--color-surface);

    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);

    text-align: left;
    cursor: pointer;

    transition:
      border-color 0.2s ease,
      transform 0.2s ease;
  }

  .special-moments-button:hover {
    border-color: var(--color-primary);
    transform: translateY(-2px);
  }

  .button-icon {
    width: 42px;
    height: 42px;

    display: grid;
    place-items: center;

    color: var(--color-primary);
    background: rgba(197, 243, 107, 0.12);

    border-radius: var(--radius-md);
    font-size: 1.5rem;
  }

  .special-moments-button strong,
  .special-moments-button small {
    display: block;
  }

  .special-moments-button strong {
    margin-bottom: 4px;
    font-size: var(--font-sm);
  }

  .special-moments-button small {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
  }

  .button-arrow {
    margin-left: auto;
    color: var(--color-primary);
    font-size: 1.2rem;
  }
`;
