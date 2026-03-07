import { createBrowserRouter } from "react-router";
import App from "./App";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import { PrivateRoute, PublicRoute, SellerRoute } from "./components/RouteGuards";
import SellerProducts from "./pages/seller/SellerProducts";
import ProductForm from "./pages/seller/ProductForm";
import Orders from "./pages/buyer/Orders";

export const router = createBrowserRouter([
  // 비로그인 전용 (이미 로그인 시 / 로 리다이렉트)
  {
    element: <PublicRoute />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/signUp", element: <SignUp /> },
    ],
  },

  // 로그인 필요 (구매자)
  {
    element: <PrivateRoute />,
    children: [
      { path: "/orders", element: <Orders /> },
    ],
  },

  // 판매자 전용
  {
    element: <SellerRoute />,
    children: [
      { path: "/seller/products", element: <SellerProducts /> },
      { path: "/seller/products/new", element: <ProductForm /> },
      { path: "/seller/products/:id/edit", element: <ProductForm /> },
    ],
  },

  // 공개 페이지
  { path: "/", element: <App /> },
]);
