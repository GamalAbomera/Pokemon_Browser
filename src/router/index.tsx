import { createBrowserRouter } from "react-router";
import { lazy, Suspense } from "react";
const PagenatedList = lazy(() => import("../views/PagenatedList"));
const InfinityScrollList = lazy(() => import("../views/InfinityScrollList"));
const Details = lazy(() => import("../views/Details"));

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <PagenatedList />
      </Suspense>
    ),
  },
  {
    path: "/infinity-scroll-list",
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <InfinityScrollList />
      </Suspense>
    ),
  },
  {
    path: "/details/:id",
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <Details />
      </Suspense>
    ),
  },
]);

export default router;
