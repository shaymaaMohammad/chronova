import styled from "styled-components";

export const SpecialEventsModalStyles = styled.div`
  padding: var(--space-2xl);
  color: #f0eee8;

  background:
    radial-gradient(
      circle at 90% 0%,
      rgba(91, 111, 128, 0.13),
      transparent 35%
    ),
    #121c28;

  .archive-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--space-lg);
    margin-bottom: var(--space-xl);
  }

  .header-content {
    text-align: left;
  }

  .eyebrow {
    display: block;
    margin-bottom: var(--space-md);
    color: #c5a878;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 2.5px;
  }

  .archive-header h2 {
    margin: 0;
    color: #f0eee8;
    font-family: Georgia, serif;
    font-size: 3.5rem;
    font-weight: 400;
    line-height: 1.08;
  }

  .archive-header h2 span {
    color: #c5a878;
    font-style: italic;
  }

  .archive-header p {
    margin: var(--space-md) 0 0;
    color: #9ba7b2;
    font-size: var(--font-sm);
    letter-spacing: 0.2px;
    line-height: 1.6;
  }

  .close-button {
    width: 42px;
    height: 42px;
    flex-shrink: 0;

    display: grid;
    place-items: center;

    color: #aeb8c2;
    background: transparent;
    border: 1px solid #394451;
    border-radius: 50%;

    font-size: 25px;
    cursor: pointer;
    transition: var(--transition-fast);
  }

  .close-button:hover {
    color: #c5a878;
    border-color: #c5a878;
    transform: rotate(90deg);
  }

  .archive-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-md);

    padding: var(--space-md) 0;
    margin-bottom: var(--space-lg);

    border-top: 1px solid #394451;
    border-bottom: 1px solid #394451;

    color: #c5a878;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 2px;
  }

  .events-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-md);
  }

  .create-capsule-button {
    width: 100%;
    min-height: 54px;
    margin-top: var(--space-lg);
    padding: var(--space-md) var(--space-lg);

    display: flex;
    justify-content: center;
    align-items: center;
    gap: var(--space-sm);

    color: #c5a878;
    background: rgba(197, 168, 120, 0.06);
    border: 1px dashed #6b604c;
    border-radius: var(--radius-sm);

    font-size: var(--font-xs);
    font-weight: 600;
    letter-spacing: 0.5px;
    cursor: pointer;

    transition: var(--transition-fast);
  }

  .create-capsule-button:hover {
    color: #f0eee8;
    background: rgba(197, 168, 120, 0.12);
    border-color: #c5a878;
  }

  .create-capsule-button span {
    font-size: 22px;
    line-height: 1;
  }

  .archive-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-md);

    margin-top: var(--space-lg);
    padding-top: var(--space-md);

    border-top: 1px solid #394451;

    color: #778591;
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 2px;
  }

  @media (max-width: 991px) {
    padding: var(--space-xl);

    .archive-header h2 {
      font-size: 3rem;
    }
  }

  @media (max-width: 767px) {
    .events-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 575px) {
    padding: var(--space-lg);

    .archive-header {
      margin-bottom: var(--space-lg);
    }

    .archive-header h2 {
      font-size: 2.3rem;
    }

    .eyebrow {
      font-size: 9px;
      letter-spacing: 2px;
    }

    .close-button {
      width: 36px;
      height: 36px;
    }

    .archive-info {
      font-size: 9px;
      letter-spacing: 1px;
    }

    .archive-footer {
      flex-direction: column;
      align-items: flex-start;
      font-size: 8px;
      letter-spacing: 1px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .close-button,
    .create-capsule-button {
      transition: none;
    }
  }
`;
