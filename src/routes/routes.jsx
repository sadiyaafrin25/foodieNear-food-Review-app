import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from "../Layouts/MainLayouts/MainLayout";
import Home from "../Pages/Home/Home";
import LatestReviews from "../Components/LatestReviews/LatestReviews";
import Login from "../Auth/Login";
import Registration from "../Auth/Registration";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children:[
        {
            path:"/",
            element:<Home></Home> ,
            loader:()=> fetch("http://localhost:3000/foods")
        },
        {
            path:"/auth/login",
            element:<Login></Login>,
        },
      ]
    },
    {
        path:"/auth/registration",
        element:<Registration></Registration> ,
    },
]);