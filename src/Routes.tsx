import React from "react";
import { useRoutes } from "react-router-dom";
import Home from "pages/Home";
import NotFound from "pages/NotFound";
import Landing from "pages/Landing";
import Navigation from "pages/Navigation";
import Search from "pages/Search";
import About from "pages/About";
import Stores from "pages/Stores";
import Blog from "pages/Blog";
import BlogPost from "pages/BlogPost";
import Listing from "pages/Listing";
import ProductDetail from "pages/ProductDetail";
import Cart from "pages/Cart";

const ProjectRoutes = () => {
  let element = useRoutes([
    { path: "/", element: <Landing /> },
    { path: "*", element: <NotFound /> },
    {
      path: "menu",
      element: <Home />,
    },
    {
      path: "navigation",
      element: <Navigation />,
    },
    {
      path: "search",
      element: <Search />,
    },
    {
      path: "about",
      element: <About />,
    },
    {
      path: "stores",
      element: <Stores />,
    },
    {
      path: "blog",
      element: <Blog />,
    },
    {
      path: "blogpost",
      element: <BlogPost />,
    },
    {
      path: "listing",
      element: <Listing />,
    },
    {
      path: "productdetail",
      element: <ProductDetail />,
    },
    {
      path: "cart",
      element: <Cart />,
    },
  ]);

  return element;
};

export default ProjectRoutes;
