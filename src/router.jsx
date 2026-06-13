import { createBrowserRouter } from 'react-router-dom';

import RootLayout    from './layouts/RootLayout.jsx';
import ErrorBoundary from './pages/ErrorBoundary.jsx';
import NotFound      from './pages/NotFound.jsx';

import Home          from './pages/Home.jsx';
import Shop          from './pages/Shop.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import About         from './pages/About.jsx';
import Gallery       from './pages/Gallery.jsx';
import FAQ           from './pages/FAQ.jsx';
import Contact       from './pages/Contact.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      { index: true,          element: <Home /> },
      { path: 'shop',         element: <Shop /> },
      { path: 'products/:id', element: <ProductDetails /> },
      { path: 'about',        element: <About /> },
      { path: 'gallery',      element: <Gallery /> },
      { path: 'faq',          element: <FAQ /> },
      { path: 'contact',      element: <Contact /> },
      { path: '*',            element: <NotFound /> },
    ],
  },
]);

export default router;
