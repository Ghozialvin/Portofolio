import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Loading from "@components/common/loading/Loading";

const Home = lazy(() => import("@pages/Home"));
const MainLayout = lazy(() => import("@layouts/MainLayout"));

const repoName = import.meta.env.VITE_REPO_NAME || "";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: (
        <Suspense fallback={<Loading />}>
          <MainLayout />
        </Suspense>
      ),
      children: [
        {
          path: "/",
          element: <Home />,
        },
      ],
    },
  ],
  { basename: `/${repoName}` }
);
