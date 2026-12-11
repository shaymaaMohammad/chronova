import styled from "styled-components";

export const TimerModeSelectorStyles = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);

  padding: var(--space-xs);

  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);

  .mode-button {
    min-width: 130px;
    min-height: 42px;
    font-size: var(--font-xs);
    letter-spacing: 0.08em;
  }

  @media (max-width: 575px) {
    width: 100%;

    .mode-button {
      flex: 1;
      min-width: 0;
      padding: 0 var(--space-sm);
    }
  }
`;
