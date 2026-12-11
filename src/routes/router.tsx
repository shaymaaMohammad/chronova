import React from "react";

import { PathConstants } from "./pathConstants";

const HomePage = React.lazy(() => import("../pages/home"));

const AnalyticsPage = React.lazy(() => import("../pages/analytics"));

const FocusGoalsPage = React.lazy(() => import("../pages/focus-goals"));

const InsightsPage = React.lazy(() => import("../pages/insights"));

const routes = [
  {
    path: PathConstants.HOME,
    element: <HomePage />,
  },
  {
    path: PathConstants.ANALYTICS,
    element: <AnalyticsPage />,
  },
  {
    path: PathConstants.FOCUS_GOALS,
    element: <FocusGoalsPage />,
  },
  {
    path: PathConstants.INSIGHTS,
    element: <InsightsPage />,
  },
];

export default routes;
