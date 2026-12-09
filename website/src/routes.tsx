import { createBrowserRouter } from "react-router";
import AppContent from "./AppContent";
import { LandingPage } from "./pages/LandingPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPost } from "./pages/BlogPost";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/app",
    element: <AppContent />,
  },
  {
    path: "/blog",
    element: <BlogPage />,
  },
  {
    path: "/blog/:slug",
    element: <BlogPost />,
  },
]);
