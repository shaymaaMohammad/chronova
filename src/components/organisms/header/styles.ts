import styled from "styled-components";

export const HeaderStyles = styled.header`
  width: 100%;
  border-bottom: 1px solid var(--color-border);

  .header-content {
    min-height: 82px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-lg);
  }

  .brand {
    display: flex;
    align-items: center;
    gap: var(--space-sm);

    flex-shrink: 0;

    color: var(--color-text-primary);
    font-size: var(--font-md);
    font-weight: 800;
    letter-spacing: 0.08em;
    text-decoration: none;
  }

  .brand-mark {
    width: 36px;
    height: 36px;

    display: grid;
    place-items: center;

    color: var(--color-surface);
    background: var(--color-primary);
    border-radius: var(--radius-sm);

    font-size: var(--font-lg);
  }

  .navigation {
    display: flex;
    align-items: center;
    gap: var(--space-xs);
  }

  .navigation a {
    padding: var(--space-sm) var(--space-md);

    color: var(--color-text-secondary);
    border-radius: var(--radius-sm);

    font-size: var(--font-sm);
    font-weight: 600;
    text-decoration: none;

    transition:
      color var(--transition-fast),
      background var(--transition-fast);
  }

  .navigation a:hover {
    color: var(--color-text-primary);
    background: var(--color-surface);
  }

  .navigation a.active {
    color: var(--color-primary);
    background: var(--color-surface);
  }

  @media (max-width: 991px) {
    .header-content {
      min-height: 75px;
      flex-wrap: wrap;
      justify-content: center;
      padding-top: var(--space-md);
      padding-bottom: var(--space-md);
    }
  }

  @media (max-width: 767px) {
    .header-content {
      align-items: stretch;
      flex-direction: column;
      gap: var(--space-md);
    }

    .brand {
      justify-content: center;
    }

    .navigation {
      width: 100%;
      justify-content: center;
      flex-wrap: wrap;
    }
  }

  @media (max-width: 575px) {
    .navigation {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--space-xs);
    }

    .navigation a {
      padding: var(--space-sm);
      text-align: center;
      font-size: var(--font-xs);
    }
  }
`;
