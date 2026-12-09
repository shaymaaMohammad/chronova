import styled from "styled-components";

export const StopwatchControlsStyles = styled.div`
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

  @media (max-width: 480px) {
    width: 100%;
    gap: var(--space-sm);

    .control-button {
      flex: 1;
      min-width: 100px;
    }
  }
`;
