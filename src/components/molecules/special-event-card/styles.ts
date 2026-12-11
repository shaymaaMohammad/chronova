import styled from "styled-components";

import type { SpecialEventType } from "../../../types/event.types";

export const SpecialEventCardStyles = styled.button<{
  $type: SpecialEventType;
}>`
  position: relative;
  overflow: hidden;

  width: 100%;
  min-height: 225px;
  padding: var(--space-lg);

  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-lg);

  text-align: left;
  color: var(--color-text-primary);

  border: 1px solid
    ${({ $type }) =>
      $type === "historical"
        ? "rgba(105, 214, 165, 0.25)"
        : $type === "memory"
          ? "rgba(153, 132, 220, 0.25)"
          : "rgba(222, 155, 181, 0.25)"};

  border-radius: var(--radius-lg);

  background:
    ${({ $type }) =>
      $type === "historical"
        ? "radial-gradient(circle at 90% 10%, rgba(105, 214, 165, 0.13), transparent 45%)"
        : $type === "memory"
          ? "radial-gradient(circle at 90% 10%, rgba(153, 132, 220, 0.16), transparent 45%)"
          : "radial-gradient(circle at 90% 10%, rgba(222, 155, 181, 0.13), transparent 45%)"},
    linear-gradient(145deg, #1c3152, #142544);

  cursor: pointer;

  transition:
    transform var(--transition-fast),
    border-color var(--transition-fast),
    box-shadow var(--transition-fast);

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.22);

    border-color: ${({ $type }) =>
      $type === "historical"
        ? "#69d6a5"
        : $type === "memory"
          ? "#b6a3f3"
          : "#e7a9c4"};
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 4px;
  }

  .card-top {
    position: relative;
    z-index: 1;

    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-sm);
  }

  .event-icon {
    width: 54px;
    height: 54px;

    display: grid;
    place-items: center;

    flex-shrink: 0;

    border-radius: var(--radius-md);

    background: ${({ $type }) =>
      $type === "historical"
        ? "rgba(105, 214, 165, 0.12)"
        : $type === "memory"
          ? "rgba(182, 163, 243, 0.12)"
          : "rgba(231, 169, 196, 0.12)"};

    font-size: 28px;
  }

  .event-badge {
    color: ${({ $type }) =>
      $type === "historical"
        ? "#69d6a5"
        : $type === "memory"
          ? "#c2b2fa"
          : "#f0b7d0"};

    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
  }

  .card-content {
    position: relative;
    z-index: 1;
  }

  .card-content h3 {
    margin: 0 0 var(--space-sm);

    color: var(--color-text-primary);

    font-size: 21px;
    font-weight: 600;
  }

  .card-content p {
    margin: 0;

    color: var(--color-text-secondary);

    font-size: var(--font-xs);
    line-height: 1.8;
  }

  .card-footer {
    position: relative;
    z-index: 1;

    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--space-sm);
  }

  .event-info {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-sm);

    color: var(--color-text-secondary);
    font-size: 11px;
  }

  .open-label {
    color: var(--color-primary);

    font-size: var(--font-sm);
    font-weight: 700;
    white-space: nowrap;
  }

  .open-label span {
    display: inline-block;
    transition: transform var(--transition-fast);
  }

  &:hover .open-label span {
    transform: translateX(5px);
  }

  .card-decoration {
    position: absolute;

    width: 140px;
    height: 140px;

    right: -55px;
    bottom: -75px;

    border-radius: 50%;

    background: ${({ $type }) =>
      $type === "historical"
        ? "rgba(105, 214, 165, 0.07)"
        : $type === "memory"
          ? "rgba(182, 163, 243, 0.07)"
          : "rgba(231, 169, 196, 0.07)"};

    pointer-events: none;
  }

  @media (max-width: 767px) {
    min-height: 210px;
  }

  @media (max-width: 575px) {
    padding: var(--space-md);

    .card-content h3 {
      font-size: var(--font-lg);
    }

    .event-badge {
      font-size: 9px;
      letter-spacing: 1px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: none;
    }

    .open-label span {
      transition: none;
    }
  }
`;
