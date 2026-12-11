import styled, { keyframes } from "styled-components";

const starMove = keyframes`
  0%, 100% {
    opacity: 0.3;
    transform: translateY(0);
  }

  50% {
    opacity: 1;
    transform: translateY(-10px);
  }
`;

const sunRise = keyframes`
  from {
    transform: translateY(35px);
    opacity: 0.3;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-12px);
  }
`;

export const SpecialEventDetailsStyles = styled.div`
  position: relative;
  overflow: hidden;

  min-height: 550px;
  padding: 30px 24px;

  border-radius: 22px;

  color: #f5f6f2;

  background:
    radial-gradient(
      circle at 15% 15%,
      rgba(197, 243, 107, 0.08),
      transparent 35%
    ),
    radial-gradient(circle at 85% 80%, rgba(47, 87, 148, 0.2), transparent 35%),
    linear-gradient(145deg, #0b1730, #142544 55%, #101b32);

  .stars {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .stars span {
    position: absolute;
    color: #c5f36b;
    animation: ${starMove} 3s infinite ease-in-out;
  }

  .stars span:nth-child(1) {
    top: 10%;
    left: 12%;
    font-size: 18px;
  }

  .stars span:nth-child(2) {
    top: 25%;
    right: 15%;
    font-size: 22px;
    animation-delay: 1s;
  }

  .stars span:nth-child(3) {
    top: 60%;
    left: 8%;
    font-size: 14px;
    animation-delay: 1.5s;
  }

  .stars span:nth-child(4) {
    top: 75%;
    right: 10%;
    font-size: 18px;
    animation-delay: 0.5s;
  }

  .stars span:nth-child(5) {
    top: 45%;
    right: 8%;
    font-size: 12px;
    animation-delay: 2s;
  }

  .stars span:nth-child(6) {
    top: 15%;
    left: 80%;
    font-size: 12px;
    animation-delay: 1.2s;
  }

  .details-content {
    position: relative;
    z-index: 1;

    display: flex;
    flex-direction: column;
    align-items: stretch;

    width: 100%;
    max-width: none;
    margin: 0;
  }

  .back-button {
    display: block;
    align-self: flex-start;

    width: fit-content;
    margin: 0;
    padding: 10px 17px;

    border: 1px solid rgba(197, 243, 107, 0.2);
    border-radius: 30px;

    color: #c5f36b;
    background: rgba(197, 243, 107, 0.06);

    cursor: pointer;

    transition:
      background 0.3s ease,
      border-color 0.3s ease;

    &:hover {
      border-color: rgba(197, 243, 107, 0.45);
      background: rgba(197, 243, 107, 0.12);
    }

    &:focus-visible {
      outline: 2px solid #c5f36b;
      outline-offset: 3px;
    }
  }

  .delete-button {
    display: block;
    width: fit-content;
    margin: 24px auto 0;
    padding: 10px 20px;

    border: 1px solid rgba(242, 139, 130, 0.3);
    border-radius: 30px;

    color: #f28b82;
    background: rgba(242, 139, 130, 0.06);

    cursor: pointer;
    transition: var(--transition-fast);

    &:hover {
      border-color: #f28b82;
      background: rgba(242, 139, 130, 0.12);
    }

    &:focus-visible {
      outline: 2px solid #f28b82;
      outline-offset: 3px;
    }
  }

  .event-content {
    padding: 35px 10px 15px;
    text-align: center;
  }

  .event-symbol {
    margin-bottom: 18px;
    font-size: 48px;
    animation: ${float} 4s infinite ease-in-out;
  }

  .event-label {
    display: block;
    margin-bottom: 15px;

    color: #c5f36b;

    font-size: 11px;
    font-weight: 700;
    letter-spacing: 3px;
  }

  .event-content h2 {
    margin: 0 0 14px;

    color: #f5f6f2;

    font-size: 40px;
    font-weight: 600;
  }

  .event-description {
    max-width: 460px;
    margin: 0 auto;

    color: #a7b3ca;
    line-height: 1.8;
  }

  .historical-time {
    display: flex;
    flex-direction: column;
    gap: 8px;

    margin: 35px auto 20px;
  }

  .time-label {
    color: #c5f36b;
    font-size: 11px;
    letter-spacing: 3px;
  }

  .historical-time strong {
    color: #c5f36b;

    font-size: 70px;
    font-weight: 600;
    letter-spacing: 5px;
  }

  .historical-time span:last-child {
    color: #a7b3ca;
  }

  .sunrise {
    position: relative;

    width: 100%;
    max-width: 330px;
    height: 100px;

    overflow: hidden;

    margin: 35px auto 15px;

    border-radius: 160px 160px 0 0;

    background: linear-gradient(to top, #8c9d78, #536d75, #252b54);
  }

  .sun {
    position: absolute;

    width: 65px;
    height: 65px;

    bottom: 15px;
    left: 50%;

    transform: translateX(-50%);

    border-radius: 50%;

    background: #c5f36b;

    box-shadow: 0 0 35px rgba(197, 243, 107, 0.4);

    animation: ${sunRise} 2s ease-out;
  }

  .horizon {
    position: absolute;
    bottom: 0;

    width: 100%;
    height: 20px;

    background: #142544;
  }

  .memory-clock {
    max-width: 360px;

    margin: 35px auto;
    padding: 25px 15px;

    border: 1px solid rgba(197, 243, 107, 0.2);
    border-radius: 18px;

    background: rgba(255, 255, 255, 0.04);
  }

  .memory-clock span,
  .memory-clock small {
    display: block;

    color: #a7b3ca;

    font-size: 11px;
    letter-spacing: 2px;
  }

  .memory-clock strong {
    display: block;

    margin: 15px 0;

    color: #c5f36b;

    font-size: 65px;
    font-family: monospace;
    letter-spacing: 5px;

    overflow-wrap: anywhere;
  }

  .elapsed-container {
    margin-top: 30px;
  }

  .elapsed-container > p {
    margin-bottom: 18px;
    color: #a7b3ca;
  }

  .elapsed-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
  }

  .elapsed-grid div {
    padding: 17px 5px;

    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 13px;

    background: rgba(255, 255, 255, 0.04);
  }

  .elapsed-grid strong {
    display: block;

    color: #c5f36b;

    font-size: 27px;
    font-family: monospace;
  }

  .elapsed-grid span {
    display: block;
    margin-top: 7px;

    color: #a7b3ca;
    font-size: 12px;
  }

  .waiting-message {
    color: #c5f36b !important;
  }

  .birthday-stars {
    margin-bottom: 20px;

    color: #c5f36b;

    font-size: 32px;
    letter-spacing: 12px;
  }

  .birthday-decoration {
    margin: 25px 0;

    font-size: 75px;

    animation: ${float} 3s infinite ease-in-out;
  }

  .birthday-form {
    display: flex;
    flex-direction: column;
    gap: 12px;

    max-width: 320px;
    margin: 30px auto;

    text-align: left;
  }

  .birthday-form label {
    color: #f5f6f2;
    font-size: 14px;
  }

  .birthday-form input {
    box-sizing: border-box;

    width: 100%;
    padding: 13px;

    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 10px;

    outline: none;

    color: #ffffff;
    background: rgba(255, 255, 255, 0.06);

    font: inherit;

    transition: border-color 0.3s ease;

    &::placeholder {
      color: rgba(255, 255, 255, 0.4);
    }

    &:focus {
      border-color: #c5f36b;
    }
  }

  .birthday-form button {
    padding: 13px;

    border: none;
    border-radius: 10px;

    color: #142544;
    background: #c5f36b;

    font-weight: 700;

    cursor: pointer;

    transition:
      background 0.3s ease,
      transform 0.3s ease;

    &:hover {
      background: #d3ff7a;
      transform: translateY(-2px);
    }

    &:focus-visible {
      outline: 2px solid #ffffff;
      outline-offset: 3px;
    }
  }

  .age-result {
    margin: 25px auto;
    animation: ${sunRise} 0.6s ease;
  }

  .age-result span {
    display: block;
    color: #c5f36b;
    font-size: 20px;
  }

  .age-result strong {
    display: block;

    margin: 10px 0;

    color: #ffffff;
    font-size: 75px;
  }

  .age-result p {
    color: #a7b3ca;
  }

  .event-message {
    margin-top: 35px;

    color: #c5f36b;
    font-style: italic;
  }

  @media (max-width: 767px) {
    .event-content h2 {
      font-size: 32px;
    }

    .historical-time strong {
      font-size: 55px;
    }

    .memory-clock strong {
      font-size: 50px;
    }
  }

  @media (max-width: 575px) {
    padding: 20px 14px;

    .event-content {
      padding: 28px 5px 15px;
    }

    .event-content h2 {
      font-size: 26px;
    }

    .elapsed-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .memory-clock strong {
      font-size: 38px;
      letter-spacing: 2px;
    }

    .event-label {
      letter-spacing: 2px;
    }

    .historical-time strong {
      font-size: 45px;
      letter-spacing: 2px;
    }

    .back-button {
      font-size: 13px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .stars span,
    .event-symbol,
    .sun,
    .birthday-decoration,
    .age-result {
      animation: none;
    }

    .back-button,
    .delete-button,
    .birthday-form button {
      transition: none;
    }
  }
`;
