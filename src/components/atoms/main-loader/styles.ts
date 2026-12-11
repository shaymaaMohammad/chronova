import styled from "styled-components";

export const MainLoaderStyles = styled.div`
  width: 100%;
  min-height: 65vh;

  display: flex;
  align-items: center;
  justify-content: center;

  .loader-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-md);
  }

  .loader-mark {
    width: 58px;
    height: 58px;

    display: grid;
    place-items: center;

    border-radius: var(--radius-md);

    color: var(--color-background);
    background: var(--color-primary);

    font-size: 30px;
    font-weight: 800;
  }

  h2 {
    color: var(--color-text-primary);
    font-size: var(--font-lg);
    font-weight: 800;
    letter-spacing: 0.2em;
  }

  p {
    color: var(--color-text-secondary);
    font-size: var(--font-xs);
    letter-spacing: 0.12em;
    text-align: center;
  }

  .loader-track {
    width: 150px;
    height: 3px;

    overflow: hidden;

    border-radius: var(--radius-full);
    background: var(--color-border);
  }

  .loader-track span {
    display: block;
    width: 40%;
    height: 100%;

    border-radius: inherit;
    background: var(--color-primary);

    animation: loading 1.2s ease-in-out infinite;
  }

  @keyframes loading {
    from {
      transform: translateX(-110%);
    }

    to {
      transform: translateX(260%);
    }
  }

  @media (max-width: 575px) {
    min-height: 50vh;

    .loader-content {
      gap: var(--space-sm);
    }
  }
`;
