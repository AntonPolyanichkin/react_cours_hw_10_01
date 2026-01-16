import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Contacts from "../pages/Contacts";

export const routes = [
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
        handle: {
          title: "Home",
        },
      },
      {
        path: "/about",
        element: <About />,
        handle: {
          title: "About",
        },
      },
      {
        path: "/contacts",
        element: <Contacts />,
        handle: {
          title: "Contacts",
        },
      },
    ],
  },
];
const router = createBrowserRouter(routes);
export default router;
