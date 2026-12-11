import styled from "styled-components";

interface StatCardStylesProps {
  $highlight: boolean;
}

export const StatCardStyles = styled.article<StatCardStylesProps>`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  padding: var(--space-lg);

  background: ${({ $highlight }) =>
    $highlight
      ? "linear-gradient(135deg, #142544, #1c3152)"
      : "var(--color-surface)"};

  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);

  .card-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-sm);

    color: var(--color-text-secondary);
    font-size: var(--font-xs);
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .card-icon {
    width: 36px;
    height: 36px;
    flex-shrink: 0;

    display: grid;
    place-items: center;

    color: var(--color-primary);
    background: var(--color-surface-light);
    border-radius: var(--radius-sm);

    font-size: var(--font-lg);
  }

  .card-value {
    color: var(--color-text-primary);
    font-family: var(--font-mono);
    font-size: 2rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }

  .card-description {
    margin: 0;
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
    line-height: 1.6;
  }

  @media (max-width: 1199px) {
    padding: var(--space-md);

    .card-value {
      font-size: 1.75rem;
    }
  }

  @media (max-width: 767px) {
    gap: var(--space-sm);

    .card-value {
      font-size: 1.5rem;
    }
  }

  @media (max-width: 575px) {
    padding: var(--space-md);

    .card-heading {
      font-size: 0.68rem;
    }

    .card-value {
      font-size: 1.4rem;
    }
  }
`;
