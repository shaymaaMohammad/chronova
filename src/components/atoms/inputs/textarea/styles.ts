import styled from "styled-components";

export const TextareaStyles = styled.div<{ $hasError: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 9px;
  width: 100%;

  label {
    color: var(--color-text-primary);
    font-size: 13px;
    font-weight: 600;
  }

  .required-mark {
    color: var(--color-danger);
    margin-left: 4px;
  }

  textarea {
    width: 100%;
    min-height: 120px;
    padding: 14px 15px;
    resize: vertical;
    border: 1px solid
      ${({ $hasError }) =>
        $hasError ? "var(--color-danger)" : "var(--color-border)"};
    border-radius: 10px;
    outline: none;
    background: var(--color-surface);
    color: var(--color-text-primary);
    font-family: inherit;
    font-size: 13px;
    line-height: 1.6;
    transition:
      border-color 0.2s ease,
      background 0.2s ease;

    &::placeholder {
      color: var(--color-text-secondary);
      opacity: 0.7;
    }

    &:focus {
      border-color: var(--color-primary);
      background: var(--color-surface-light);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  .field-error {
    color: var(--color-danger);
    font-size: 11px;
  }
`;
