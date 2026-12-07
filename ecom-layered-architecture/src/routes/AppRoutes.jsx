import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import PublicProtected from "./Protected/PublicProtected";
import AuthLayout from "../app/layout/AuthLayout";
import LoginPage from "../features/auth/ui/pages/LoginPage";
import RegisterPage from "../features/auth/ui/pages/RegisterPage";
import MainProtected from "./Protected/MainProtected";
import HomePage from "../shared/ui/pages/HomePage";
import ProductPage from "../features/products/ui/pages/ProductPage";
import CartPage from "../features/cart/ui/pages/CartPage";
import OrderPage from "../features/orders/ui/pages/OrderPage";

const AppRoutes = () => {
  let router = createBrowserRouter([
    {
      path: "/",
      element:<PublicProtected />,
      children: [
        {
            path: "",
            element: <AuthLayout />,
            children: [
                {
                    path: '',
                    element:<LoginPage />
                },
                {
                    path: "register",
                    element: <RegisterPage />
                }
            ]
        }
      ]
    },
    {
       path: "/main",
       element: <MainProtected  />,
       children: [
        {
            path: "",
            element: <MainProtected />,
            children: [
                {
                    path: "",
                    element: <HomePage />
                },
                {
                    path: "product",
                    element: <ProductPage />
                },
                {
                    path: "cart",
                    element: <CartPage/>
                },
                {
                    path: "orders",
                    element: <OrderPage />
                },
            ]
        }
       ] 
    }
  ]);

  return <RouterProvider router={router}/>;
};

export default AppRoutes;
