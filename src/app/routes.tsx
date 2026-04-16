import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Homepage } from "./pages/Homepage";
import { EngineFamily } from "./pages/EngineFamily";
import { EngineDetail } from "./pages/EngineDetail";
import { Compare } from "./pages/Compare";
import { Glossary } from "./pages/Glossary";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Homepage },
      { path: "engines/:familyId", Component: EngineFamily },
      { path: "engine/:engineId", Component: EngineDetail },
      { path: "compare", Component: Compare },
      { path: "glossary", Component: Glossary },
    ],
  },
]);
