import styled from "styled-components";

export const StopwatchControlsStyles = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: var(--space-md);

  .control-button {
    min-width: 120px;
  }

  .reset-button {
    color: var(--color-text-secondary);
  }

  @media (max-width: 575px) {
    gap: var(--space-sm);

    .control-button {
      flex: 1;
      min-width: 0;
    }
  }
`;
