import { signOut } from "firebase/auth";
import { Link } from "react-router";
import { auth } from "./firebase";

export default function App() {
  // 전역 상태에서 로그인 정보에 따라 로그인/로그아웃 버튼 보여주기
  return (
    <div className="flex flex-col gap-10 h-screen items-center justify-center">
      <Link to="/login">로그인</Link>
      <button onClick={() => signOut(auth)}>로그아웃</button>
      <Link to="/signUp">회원가입</Link>
    </div>
  );
}
