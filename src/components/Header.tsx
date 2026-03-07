import { Link, useNavigate } from "react-router";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase";
import { useAuth } from "@/context/AuthContext";
import { Button } from "./ui/button";
import { ShoppingBag } from "lucide-react";

export default function Header() {
  const { user, role, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  if (loading) return null;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* 로고 */}
        <Link to="/" className="flex items-center gap-2 font-bold text-lg tracking-wider">
          <ShoppingBag size={20} />
          WOOKOMMERCE
        </Link>

        {/* 네비게이션 */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link to="/" className="text-gray-600 hover:text-black transition-colors">홈</Link>
          {role === "seller" && (
            <Link to="/seller/products" className="text-gray-600 hover:text-black transition-colors">
              상품 관리
            </Link>
          )}
          {role === "buyer" && (
            <Link to="/orders" className="text-gray-600 hover:text-black transition-colors">
              구매 이력
            </Link>
          )}
        </nav>

        {/* 사용자 영역 */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-gray-600 hidden md:block">
                <span className="font-medium">{user.displayName || user.email}</span>
                {role === "seller" && (
                  <span className="ml-1 text-xs bg-black text-white px-1.5 py-0.5 rounded">판매자</span>
                )}
              </span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                로그아웃
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login">로그인</Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/signUp">회원가입</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
