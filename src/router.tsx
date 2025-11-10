import { createBrowserRouter } from "react-router";
import App from "./App";
import Login from "./components/Login";
import SignUp from "./components/SignUp";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signUp",
    element: <SignUp />,
  },
]);
