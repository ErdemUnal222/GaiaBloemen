// src/app/router.jsx
import { createBrowserRouter } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails.jsx";

import RootLayout from "./layouts/RootLayout.jsx";
import NotFound from "./pages/NotFound.jsx";
import ErrorBoundary from "./pages/ErrorBoundary.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      { index: true, element: <Home /> },
      { path: "shop", element: <Shop /> },
      { path: "products/:id", element: <ProductDetails /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
