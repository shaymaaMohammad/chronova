import styled from "styled-components";

export const LayoutStyles = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  background: var(--color-background);

  .layout-content {
    flex: 1;
    display: flex;
    flex-direction: column;

    padding-top: var(--space-xl);
    padding-bottom: var(--space-xl);
  }

  @media (max-width: 767px) {
    .layout-content {
      padding-top: var(--space-lg);
      padding-bottom: var(--space-lg);
    }
  }

  @media (max-width: 575px) {
    .layout-content {
      padding-top: var(--space-md);
      padding-bottom: var(--space-md);
    }
  }
`;
