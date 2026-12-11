import styled from "styled-components";

export const SpecialEventFormStyles = styled.div`
  width: 100%;
  padding: var(--space-2xl);

  color: var(--color-text-primary);

  background:
    radial-gradient(
      circle at 100% 0%,
      rgba(91, 111, 128, 0.13),
      transparent 40%
    ),
    #121c28;

  .form-heading {
    margin-bottom: var(--space-xl);
    padding-bottom: var(--space-lg);
    border-bottom: 1px solid #394451;
  }

  .form-label {
    display: block;
    margin-bottom: var(--space-md);

    color: #c5a878;
    font-size: var(--font-xs);
    font-weight: 600;
    letter-spacing: 2.5px;
  }

  .form-heading h2 {
    margin: 0;
    color: #f0eee8;
    font-family: Georgia, serif;
    font-size: 2.25rem;
    font-weight: 400;
    line-height: 1.2;
  }

  .form-heading p {
    margin: var(--space-sm) 0 0;
    color: #9ba7b2;
    font-size: var(--font-sm);
    line-height: 1.6;
  }

  .event-form {
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
  }

  .date-time-fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-md);
  }

  .form-actions {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: var(--space-sm);

    margin-top: var(--space-sm);
    padding-top: var(--space-lg);

    border-top: 1px solid #394451;
  }

  .form-actions button {
    min-width: 135px;
    min-height: 44px;
    padding: var(--space-sm) var(--space-lg);

    border-radius: var(--radius-sm);

    font-family: inherit;
    font-size: var(--font-xs);
    font-weight: 600;

    cursor: pointer;

    transition:
      background var(--transition-fast),
      border-color var(--transition-fast),
      color var(--transition-fast);
  }

  .cancel-button {
    color: #aeb8c2;
    background: transparent;
    border: 1px solid #394451;
  }

  .cancel-button:hover {
    color: #f0eee8;
    border-color: #89939e;
    background: rgba(255, 255, 255, 0.04);
  }

  .save-button {
    color: #121c28;
    background: #c5a878;
    border: 1px solid #c5a878;
  }

  .save-button:hover {
    color: #121c28;
    background: #d6bc91;
    border-color: #d6bc91;
  }

  .save-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  @media (max-width: 991px) {
    padding: var(--space-xl);

    .form-heading h2 {
      font-size: 2rem;
    }
  }

  @media (max-width: 767px) {
    .date-time-fields {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 575px) {
    padding: var(--space-lg);

    .form-heading {
      margin-bottom: var(--space-lg);
      padding-bottom: var(--space-md);
    }

    .form-heading h2 {
      font-size: 1.75rem;
    }

    .form-actions {
      flex-direction: column-reverse;
      align-items: stretch;
    }

    .form-actions button {
      width: 100%;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .form-actions button {
      transition: none;
    }
  }
`;
