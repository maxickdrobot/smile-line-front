import { createBrowserRouter } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout/AuthLayout.jsx";
import MainLayout from "../layouts/MainLayout/MainLayout.jsx";

import LoginPage from "../pages/Login/LoginPage.jsx";
import RegisterPage from "../pages/Register/RegisterPage.jsx";

import HomePage from "../pages/Home/HomePage.jsx";
import { PATHS } from "./routs.js";
import ProtectedRoute from "./ProtectedRouter.jsx";
import Verification from "../pages/Verification/Verification.jsx";
import FriendsPage from "../pages/Friends/FriendsPage.jsx";
import NotFoundPage from "../pages/PageNotFound/NotFoundPage.jsx";

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      {
        path: PATHS.LOGIN,
        element: <LoginPage />,
      },
      {
        path: PATHS.REGISTER,
        element: <RegisterPage />,
      },
      {
        path: PATHS.VERIFY_EMAIL,
        element: <Verification />,
      },
    ],
  },

  {
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: PATHS.HOME,
        element: <HomePage />,
      },
      {
        path: PATHS.FRIENDS,
        element: <FriendsPage />
      }, {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },

]);