import { MainLoaderStyles } from "./styles";

function MainLoader() {
  return (
    <MainLoaderStyles>
      <div className="loader-content">
        <span className="loader-mark">C</span>

        <h2>CHRONOVA</h2>

        <p>PREPARING YOUR TIME STUDIO</p>

        <div className="loader-track">
          <span />
        </div>
      </div>
    </MainLoaderStyles>
  );
}

export default MainLoader;
