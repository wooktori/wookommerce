import { Navigate, Outlet } from "react-router";
import { useAuth } from "@/context/AuthContext";

/** 로그인한 사용자만 접근 가능 */
export const PrivateRoute = () => {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex h-screen items-center justify-center">로딩 중...</div>;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

/** 판매자만 접근 가능 */
export const SellerRoute = () => {
  const { user, role, loading } = useAuth();
  if (loading) return <div className="flex h-screen items-center justify-center">로딩 중...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (role !== "seller") return <Navigate to="/" replace />;
  return <Outlet />;
};

/** 비로그인 사용자만 접근 가능 (로그인/회원가입) */
export const PublicRoute = () => {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex h-screen items-center justify-center">로딩 중...</div>;
  return user ? <Navigate to="/" replace /> : <Outlet />;
};
