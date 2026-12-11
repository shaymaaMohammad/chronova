import styled from "styled-components";

export const PageNotFoundStyles = styled.section`
  width: 100%;
  min-height: 75vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-md);
  padding: var(--space-2xl);
  text-align: center;

  .error-code {
    color: var(--color-primary);
    font-family: var(--font-mono);
    font-size: 5rem;
    font-weight: 700;
  }

  h1 {
    color: var(--color-text-primary);
    font-size: 1.75rem;
  }

  p {
    max-width: 430px;
    margin: 0;
    color: var(--color-text-secondary);
    font-size: var(--font-sm);
    line-height: 1.7;
  }

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-top: var(--space-md);
    padding: var(--space-sm) var(--space-xl);
    border-radius: var(--radius-full);
    color: var(--color-background);
    background: var(--color-primary);
    font-weight: 700;
    text-decoration: none;
    transition: background var(--transition-fast);
  }

  a:hover {
    background: var(--color-primary-hover);
  }

  @media (max-width: 767px) {
    min-height: 65vh;

    .error-code {
      font-size: 4rem;
    }

    h1 {
      font-size: 1.5rem;
    }
  }

  @media (max-width: 575px) {
    padding: var(--space-lg);

    .error-code {
      font-size: 3.5rem;
    }

    h1 {
      font-size: 1.25rem;
    }

    p {
      font-size: var(--font-xs);
    }
  }
`;
