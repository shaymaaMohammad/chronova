import { Link } from "react-router-dom";

import { PathConstants } from "../../routes/pathConstants";

import { PageNotFoundStyles } from "./styles";

function PageNotFound() {
  return (
    <PageNotFoundStyles>
      <span className="error-code">404</span>

      <h1>This moment doesn't exist.</h1>

      <p>
        The page you're looking for may have moved or is no longer available.
      </p>

      <Link to={PathConstants.HOME}>Back to CHRONOVA</Link>
    </PageNotFoundStyles>
  );
}

export default PageNotFound;
