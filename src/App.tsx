import { Link } from "react-router";

export default function App() {
  return (
    <div className="flex flex-col gap-10 h-screen items-center justify-center">
      <Link to="/login">Login</Link>
      <Link to="/signUp">Sign Up</Link>
    </div>
  );
}
