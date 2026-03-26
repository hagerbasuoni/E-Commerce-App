import Home from "../pages/Home";
import Shop from "../pages/Shop";
import Cart from "../pages/Cart";

export const routes = [
  { path: "/", element: <Home /> },
  { path: "/shop", element: <Shop /> },
  { path: "/cart", element: <Cart /> },
];
