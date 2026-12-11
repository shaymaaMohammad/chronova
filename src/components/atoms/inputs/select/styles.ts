import styled from "styled-components";

export const SelectStyles = styled.div<{ $hasError: boolean }>`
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

  .event-select__control {
    min-height: 48px;
    border: 1px solid
      ${({ $hasError }) =>
        $hasError ? "var(--color-danger)" : "var(--color-border)"};
    border-radius: 10px;
    background: var(--color-surface);
    box-shadow: none;
    cursor: pointer;
    transition:
      border-color 0.2s ease,
      background 0.2s ease;

    &:hover {
      border-color: var(--color-primary);
    }

    &--is-focused {
      border-color: var(--color-primary);
      background: var(--color-surface-light);
      box-shadow: none;
    }
  }

  .event-select__value-container {
    padding: 4px 14px;
  }

  .event-select__single-value {
    color: var(--color-text-primary);
    font-size: 13px;
  }

  .event-select__placeholder {
    color: var(--color-text-secondary);
    font-size: 13px;
    opacity: 0.7;
  }

  .event-select__indicator {
    color: var(--color-text-secondary);
  }

  .event-select__indicator-separator {
    display: none;
  }

  .event-select__menu {
    z-index: 10;
    overflow: hidden;
    border: 1px solid var(--color-border);
    border-radius: 10px;
    background: var(--color-surface);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
  }

  .event-select__menu-list {
    padding: 5px;
  }

  .event-select__option {
    padding: 11px 12px;
    border-radius: 7px;
    color: var(--color-text-secondary);
    font-size: 13px;
    cursor: pointer;

    &--is-focused {
      background: var(--color-surface-light);
      color: var(--color-text-primary);
    }

    &--is-selected {
      background: var(--color-primary);
      color: var(--color-background);
      font-weight: 600;
    }
  }

  .field-error {
    color: var(--color-danger);
    font-size: 11px;
  }
`;
