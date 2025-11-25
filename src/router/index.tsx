import { createBrowserRouter } from "react-router";
import PagenatedList from "../views/PagenatedList";
import InfinityScrollList from "../views/InfinityScrollList";
import Details from "../views/Details";

const router = createBrowserRouter([
  {
    path: "/",
    element: <PagenatedList />,
  },
  {
    path: "/infinity-scroll-list",
    element: <InfinityScrollList />,
  },
  {
    path: "/details/:id",
    element: <Details />,
  },
]);

export default router;
