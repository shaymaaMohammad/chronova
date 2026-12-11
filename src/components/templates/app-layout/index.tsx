import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import Header from "../../organisms/header";
import MainLoader from "../../atoms/main-loader";

import { LayoutStyles } from "./styles";

function Layout() {
  return (
    <LayoutStyles>
      <Header />

      <main className="container layout-content">
        <Suspense fallback={<MainLoader />}>
          <Outlet />
        </Suspense>
      </main>
    </LayoutStyles>
  );
}

export default Layout;
