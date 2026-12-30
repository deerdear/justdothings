import { createElement, lazy } from "react";
const Index = lazy(() => import("./pages/Index.jsx"));
const EssayOne = lazy(() => import("./pages/essays/EssayOne.jsx"));
const EssayTwo = lazy(() => import("./pages/essays/EssayTwo.jsx"));
const Reading = lazy(() => import("./pages/Reading.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

export const navItems = [
  { to: "/", page: <Index /> },
  { to: "/essays/one", page: <EssayOne /> },
  { to: "/essays/two", page: <EssayTwo /> },
  { to: "/reading", page: <Reading /> },
  { to: "*", page: <NotFound /> },
  // Annotation tool — needs the dev server's /__books endpoints. The import
  // sits inside the branch so the whole page drops out of a production build.
  ...(import.meta.env.DEV
    ? [
        {
          to: "/reading/review",
          page: createElement(lazy(() => import("./pages/ReadingReview.jsx"))),
        },
      ]
    : []),
];
