import { createBrowserRouter } from "react-router";
import { lazy, Suspense } from "react";
import ErrorBoundary from "../components/error/ErrorBoundary";
import Loading from "../components/loaders/Loading";

const PagenatedList = lazy(() => import("../views/PagenatedList"));
const InfinityScrollList = lazy(() => import("../views/InfinityScrollList"));
const Details = lazy(() => import("../views/Details"));

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ErrorBoundary>
        <Suspense fallback={<Loading />}>
          <PagenatedList />
        </Suspense>
      </ErrorBoundary>
    ),
  },
  {
    path: "/infinity-scroll-list",
    element: (
      <ErrorBoundary>
        <Suspense fallback={<Loading />}>
          <InfinityScrollList />
        </Suspense>
      </ErrorBoundary>
    ),
  },
  {
    path: "/details/:id",
    element: (
      <ErrorBoundary>
        <Suspense fallback={<Loading />}>
          <Details />
        </Suspense>
      </ErrorBoundary>
    ),
  },
]);

export default router;
