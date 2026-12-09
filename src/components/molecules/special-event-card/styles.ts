import styled from "styled-components";

import type { SpecialEventType } from "../../../types/event.types";

export const SpecialEventCardStyles = styled.button<{
  $type: SpecialEventType;
}>`
  position: relative;
  overflow: hidden;

  width: 100%;
  min-height: 225px;
  padding: 24px;

  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 22px;

  text-align: left;
  color: #ffffff;

  border: 1px solid
    ${({ $type }) =>
      $type === "historical"
        ? "rgba(118, 190, 151, 0.3)"
        : $type === "memory"
          ? "rgba(153, 132, 220, 0.3)"
          : "rgba(222, 155, 181, 0.3)"};

  border-radius: 18px;

  background: ${({ $type }) =>
    $type === "historical"
      ? "radial-gradient(circle at 90% 10%, rgba(104, 173, 137, 0.2), transparent 45%), linear-gradient(145deg, #1b2b35, #19243a)"
      : $type === "memory"
        ? "radial-gradient(circle at 90% 10%, rgba(133, 112, 205, 0.25), transparent 45%), linear-gradient(145deg, #252044, #19213d)"
        : "radial-gradient(circle at 90% 10%, rgba(207, 130, 163, 0.2), transparent 45%), linear-gradient(145deg, #35223b, #24203d)"};

  cursor: pointer;

  transition:
    transform 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25);

    border-color: ${({ $type }) =>
      $type === "historical"
        ? "#91c9a7"
        : $type === "memory"
          ? "#b6a3f3"
          : "#e7a9c4"};
  }

  &:focus-visible {
    outline: 2px solid #e6cd95;
    outline-offset: 4px;
  }

  .card-top {
    position: relative;
    z-index: 1;

    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .event-icon {
    width: 54px;
    height: 54px;

    display: grid;
    place-items: center;

    border-radius: 15px;

    background: ${({ $type }) =>
      $type === "historical"
        ? "rgba(145, 201, 167, 0.14)"
        : $type === "memory"
          ? "rgba(182, 163, 243, 0.14)"
          : "rgba(231, 169, 196, 0.14)"};

    font-size: 28px;
  }

  .event-badge {
    color: ${({ $type }) =>
      $type === "historical"
        ? "#a9d9ba"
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
    margin: 0 0 10px;
    color: #ffffff;
    font-size: 21px;
    font-weight: 600;
  }

  .card-content p {
    margin: 0;
    color: #b8b7cd;
    font-size: 13px;
    line-height: 1.8;
  }

  .card-footer {
    position: relative;
    z-index: 1;

    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
  }

  .event-info {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    color: #aaaac3;
    font-size: 11px;
  }

  .open-label {
    color: ${({ $type }) =>
      $type === "historical"
        ? "#a9d9ba"
        : $type === "memory"
          ? "#c2b2fa"
          : "#f0b7d0"};

    font-size: 13px;
    font-weight: 700;
    white-space: nowrap;
  }

  .open-label span {
    display: inline-block;
    transition: transform 0.3s ease;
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
        ? "rgba(145, 201, 167, 0.08)"
        : $type === "memory"
          ? "rgba(182, 163, 243, 0.08)"
          : "rgba(231, 169, 196, 0.08)"};

    pointer-events: none;
  }

  @media (max-width: 500px) {
    min-height: 210px;
    padding: 19px;

    .card-content h3 {
      font-size: 19px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: none;
    }
  }
`;
