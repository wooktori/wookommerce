import { Link } from "react-router";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase";
import useAuth from "@/utils/useAuth";

export default function Header() {
  const { user, loading } = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
    alert("로그아웃 되었습니다.");
  };

  if (loading) return null;

  return (
    <div className="flex gap-4 bg-slate-300 p-4">
      {user ? (
        <>
          <span>{user.email}님 환영합니다!</span>
          <button onClick={handleLogout}>로그아웃</button>
        </>
      ) : (
        <>
          <Link to="/login">로그인</Link>
          <Link to="/signUp">회원가입</Link>
        </>
      )}
    </div>
  );
}
