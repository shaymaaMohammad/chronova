import styled from "styled-components";

export type ButtonVariant = "primary" | "secondary" | "ghost";

export const ButtonStyles = styled.button<{ $variant: ButtonVariant }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);

  min-height: 46px;
  padding: 0 var(--space-lg);

  border: 1px solid transparent;
  border-radius: var(--radius-md);

  font-family: var(--font-primary);
  font-size: var(--font-sm);
  font-weight: 700;

  transition:
    background var(--transition-fast),
    border-color var(--transition-fast),
    color var(--transition-fast),
    transform var(--transition-fast);

  background: ${({ $variant }) =>
    $variant === "primary"
      ? "var(--color-primary)"
      : $variant === "secondary"
        ? "var(--color-surface-light)"
        : "transparent"};

  color: ${({ $variant }) =>
    $variant === "primary"
      ? "var(--color-background)"
      : "var(--color-text-primary)"};

  border-color: ${({ $variant }) =>
    $variant === "secondary" ? "var(--color-border)" : "transparent"};

  &:hover:not(:disabled) {
    background: ${({ $variant }) =>
      $variant === "primary"
        ? "var(--color-primary-hover)"
        : $variant === "secondary"
          ? "var(--color-border)"
          : "var(--color-surface-light)"};

    transform: translateY(-2px);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    transform: none;
    cursor: not-allowed;
    opacity: 0.5;
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 3px;
  }
`;
