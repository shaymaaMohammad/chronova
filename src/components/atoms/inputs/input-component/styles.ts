import styled from "styled-components";

export const InputStyles = styled.div<{ $hasError: boolean }>`
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: 9px;

  label {
    color: var(--color-text-primary);
    font-size: 13px;
    font-weight: 600;
  }

  .required-mark {
    margin-left: 5px;
    color: var(--color-danger);
  }

  input {
    box-sizing: border-box;
    width: 100%;
    min-height: 48px;
    padding: 13px 15px;

    border: 1px solid
      ${({ $hasError }) =>
        $hasError ? "var(--color-danger)" : "var(--color-border)"};

    border-radius: 10px;
    outline: none;

    color: var(--color-text-primary);
    background: var(--color-surface);

    font-family: inherit;
    font-size: 14px;

    transition:
      border-color 0.2s ease,
      background 0.2s ease;

    &:focus {
      border-color: var(--color-primary);
      background: var(--color-surface-light);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &::placeholder {
      color: var(--color-text-secondary);
      opacity: 0.7;
    }
  }

  .error-message {
    color: var(--color-danger);
    font-size: 11px;
  }

  @media (max-width: 500px) {
    input {
      padding: 12px;
      font-size: 13px;
    }
  }
`;
