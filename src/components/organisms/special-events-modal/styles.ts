import styled, { createGlobalStyle } from "styled-components";

export const ModalGlobalStyles = createGlobalStyle`
  .midnight-modal-dialog {
    max-width: 950px;
  }

  .midnight-modal-content {
    overflow: hidden;
    border: 1px solid #394451;
    border-radius: 6px;
    background: #121c28;
  }

  .midnight-modal-backdrop {
    background: #070d14;
  }

  .midnight-modal-backdrop.show {
    opacity: 0.88;
  }

  .midnight-modal-content .modal-body {
    padding: 0;
  }

  @media (max-width: 576px) {
    .midnight-modal-dialog {
      margin: 12px;
    }
  }
`;

export const SpecialEventsModalStyles = styled.div`
  padding: 42px;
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
    gap: 20px;
    margin-bottom: 45px;
  }

  .header-content {
    text-align: left;
  }

  .eyebrow {
    display: block;
    margin-bottom: 24px;
    color: #c5a878;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 3px;
  }

  .archive-header h2 {
    margin: 0;
    color: #f0eee8;
    font-family: Georgia, serif;
    font-size: clamp(38px, 6vw, 62px);
    font-weight: 400;
    line-height: 1.1;
  }

  .archive-header h2 span {
    color: #c5a878;
    font-style: italic;
  }

  .archive-header p {
    margin-top: 18px;
    color: #9ba7b2;
    font-size: 14px;
    letter-spacing: 0.3px;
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

    transition: 0.3s;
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
    gap: 15px;

    padding: 15px 0;
    margin-bottom: 20px;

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
    gap: 18px;
  }

  .archive-footer {
    display: flex;
    justify-content: space-between;
    gap: 15px;

    margin-top: 35px;
    padding-top: 20px;

    border-top: 1px solid #394451;

    color: #778591;
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 2px;
  }

  @media (max-width: 650px) {
    padding: 25px 18px;

    .archive-header {
      margin-bottom: 30px;
    }

    .archive-header h2 {
      font-size: 38px;
    }

    .eyebrow {
      font-size: 9px;
      letter-spacing: 2px;
    }

    .events-grid {
      grid-template-columns: 1fr;
    }

    .archive-footer {
      font-size: 8px;
      letter-spacing: 1px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .close-button {
      transition: none;
    }
  }
`;
