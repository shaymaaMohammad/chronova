import styled from "styled-components";

export const PageHeadingStyles = styled.header`
  width: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-lg);

  .heading-content {
    min-width: 0;
  }

  .eyebrow {
    display: block;
    margin-bottom: var(--space-sm);
    color: var(--color-primary);
    font-size: var(--font-xs);
    font-weight: 800;
    letter-spacing: 0.12em;
  }

  h1 {
    margin-bottom: var(--space-xs);
    color: var(--color-text-primary);
    font-size: 2.5rem;
    font-weight: 800;
    overflow-wrap: anywhere;
  }

  p {
    max-width: 550px;
    margin: 0;
    color: var(--color-text-secondary);
    font-size: var(--font-sm);
    line-height: 1.7;
  }

  .heading-aside {
    flex-shrink: 0;
  }

  @media (max-width: 1199px) {
    h1 {
      font-size: 2.25rem;
    }
  }

  @media (max-width: 991px) {
    align-items: flex-start;
    gap: var(--space-md);

    h1 {
      font-size: 2rem;
    }
  }

  @media (max-width: 767px) {
    flex-direction: column;

    .heading-aside {
      width: 100%;
    }
  }

  @media (max-width: 575px) {
    gap: var(--space-sm);

    h1 {
      font-size: 1.75rem;
    }

    p {
      font-size: var(--font-xs);
    }
  }
`;
