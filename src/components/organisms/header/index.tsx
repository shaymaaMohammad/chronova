import { NavLink } from "react-router-dom";

import { PathConstants } from "../../../routes/pathConstants";

import { HeaderStyles } from "./styles";

function Header() {
  return (
    <HeaderStyles>
      <div className="container header-content">
        <NavLink to={PathConstants.HOME} className="brand">
          <span className="brand-mark">C</span>
          <span>CHRONOVA</span>
        </NavLink>

        <nav className="navigation">
          <NavLink to={PathConstants.HOME} end>
            Time Studio
          </NavLink>

          <NavLink to={PathConstants.ANALYTICS}>Analytics</NavLink>

          <NavLink to={PathConstants.FOCUS_GOALS}>Focus Goals</NavLink>

          <NavLink to={PathConstants.INSIGHTS}>Insights</NavLink>
        </nav>
      </div>
    </HeaderStyles>
  );
}

export default Header;
