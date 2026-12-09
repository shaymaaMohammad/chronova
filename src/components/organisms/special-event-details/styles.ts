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
  color: #f5f3ff;

  background:
    radial-gradient(
      circle at 15% 15%,
      rgba(103, 80, 164, 0.3),
      transparent 35%
    ),
    radial-gradient(circle at 85% 80%, rgba(47, 87, 148, 0.3), transparent 35%),
    linear-gradient(145deg, #111329, #191a38 55%, #101b32);

  .stars {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .stars span {
    position: absolute;
    color: #f5d995;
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
    max-width: 650px;
    margin: 0 auto;
  }

  .back-button {
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 30px;
    padding: 10px 17px;
    color: #e3defb;
    background: rgba(255, 255, 255, 0.06);
    cursor: pointer;
    transition: 0.3s;
  }

  .back-button:hover {
    background: rgba(255, 255, 255, 0.13);
  }

  .event-content {
    text-align: center;
    padding: 35px 10px 15px;
  }

  .event-symbol {
    font-size: 48px;
    margin-bottom: 18px;
    animation: ${float} 4s infinite ease-in-out;
  }

  .event-label {
    display: block;
    color: #d7bd83;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 3px;
    margin-bottom: 15px;
  }

  .event-content h2 {
    font-size: clamp(26px, 5vw, 40px);
    margin: 0 0 14px;
    color: #ffffff;
  }

  .event-description {
    max-width: 460px;
    margin: 0 auto;
    color: #b9bad0;
    line-height: 1.8;
  }

  .historical-time {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin: 35px auto 20px;
  }

  .time-label {
    color: #d7bd83;
    font-size: 11px;
    letter-spacing: 3px;
  }

  .historical-time strong {
    font-size: clamp(45px, 8vw, 70px);
    font-weight: 600;
    color: #f5d995;
    letter-spacing: 5px;
  }

  .historical-time span:last-child {
    color: #c2c1d4;
  }

  .sunrise {
    position: relative;
    width: 100%;
    max-width: 330px;
    height: 100px;
    margin: 35px auto 15px;
    overflow: hidden;
    border-radius: 160px 160px 0 0;
    background: linear-gradient(to top, #d58b70, #7e638b, #252b54);
  }

  .sun {
    position: absolute;
    width: 65px;
    height: 65px;
    bottom: 15px;
    left: 50%;
    transform: translateX(-50%);
    border-radius: 50%;
    background: #ffe0a1;
    box-shadow: 0 0 35px rgba(255, 208, 132, 0.7);
    animation: ${sunRise} 2s ease-out;
  }

  .horizon {
    position: absolute;
    bottom: 0;
    width: 100%;
    height: 20px;
    background: #25203d;
  }

  .memory-clock {
    margin: 35px auto;
    padding: 25px 15px;
    max-width: 360px;
    border: 1px solid rgba(215, 189, 131, 0.25);
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.05);
  }

  .memory-clock span,
  .memory-clock small {
    display: block;
    color: #c5c2da;
    font-size: 11px;
    letter-spacing: 2px;
  }

  .memory-clock strong {
    display: block;
    margin: 15px 0;
    font-size: 65px;
    color: #f5d995;
    font-family: monospace;
    letter-spacing: 5px;
  }

  .elapsed-container {
    margin-top: 30px;
  }

  .elapsed-container > p {
    color: #c5c2da;
    margin-bottom: 18px;
  }

  .elapsed-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
  }

  .elapsed-grid div {
    padding: 17px 5px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 13px;
    background: rgba(255, 255, 255, 0.06);
  }

  .elapsed-grid strong {
    display: block;
    font-size: 27px;
    color: #f5d995;
    font-family: monospace;
  }

  .elapsed-grid span {
    display: block;
    margin-top: 7px;
    color: #aaaac3;
    font-size: 12px;
  }

  .waiting-message {
    color: #f5d995 !important;
  }

  .birthday-stars {
    color: #f5d995;
    font-size: 32px;
    letter-spacing: 12px;
    margin-bottom: 20px;
  }

  .birthday-decoration {
    font-size: 75px;
    margin: 25px 0;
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
    color: #e3defb;
    font-size: 14px;
  }

  .birthday-form input {
    width: 100%;
    padding: 13px;
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 10px;
    outline: none;
    color: white;
    background: rgba(255, 255, 255, 0.08);
  }

  .birthday-form input:focus {
    border-color: #d7bd83;
  }

  .birthday-form button {
    padding: 13px;
    border: none;
    border-radius: 10px;
    color: #242039;
    background: #e4c98e;
    font-weight: 700;
    cursor: pointer;
    transition: 0.3s;
  }

  .birthday-form button:hover {
    background: #f5d995;
  }

  .age-result {
    margin: 25px auto;
    animation: ${sunRise} 0.6s ease;
  }

  .age-result span {
    display: block;
    color: #f5d995;
    font-size: 20px;
  }

  .age-result strong {
    display: block;
    margin: 10px 0;
    font-size: 75px;
    color: #ffffff;
  }

  .age-result p {
    color: #c5c2da;
  }

  .event-message {
    margin-top: 35px;
    color: #d7bd83;
    font-style: italic;
  }

  @media (prefers-reduced-motion: reduce) {
    .stars span,
    .event-symbol,
    .sun,
    .birthday-decoration,
    .age-result {
      animation: none;
    }
  }

  @media (max-width: 500px) {
    padding: 20px 14px;

    .event-content {
      padding-top: 28px;
    }

    .elapsed-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .memory-clock strong {
      font-size: 48px;
    }

    .event-label {
      letter-spacing: 2px;
    }
  }
`;
