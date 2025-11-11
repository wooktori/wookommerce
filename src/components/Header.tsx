import { Link } from "react-router";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase";
import useAuth from "@/utils/useAuth";
import { Button } from "./ui/button";

export default function Header() {
  const { user, loading } = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
    alert("로그아웃 되었습니다.");
  };

  if (loading) return null;

  return (
    <div className="flex justify-end gap-4 bg-gray-400 p-4">
      {user ? (
        <>
          <span>{user.displayName || user.email}님 환영합니다!</span>
          <Button onClick={handleLogout}>로그아웃</Button>
        </>
      ) : (
        <>
          <Button asChild>
            <Link to="/login">로그인</Link>
          </Button>
          <Button asChild>
            <Link to="/signUp">회원가입</Link>
          </Button>
        </>
      )}
    </div>
  );
}
