import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPost } from "./pages/BlogPost";
import AppMain from "./AppMain";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/app",
    Component: AppMain,
  },
  {
    path: "/blog",
    Component: BlogPage,
  },
  {
    path: "/blog/:slug",
    Component: BlogPost,
  },
]);
