import { auth } from "@/firebase";
import { zodResolver } from "@hookform/resolvers/zod";
import { GoogleAuthProvider, browserSessionPersistence, setPersistence, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { useForm } from "react-hook-form";
import { useNavigate, Link, useLocation } from "react-router";
import z from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { FaGoogle } from "react-icons/fa";

const LoginSchema = z.object({
  email: z.email({ message: "올바른 이메일 주소를 입력하세요." }),
  password: z.string().min(8, { message: "비밀번호는 최소 8자 이상이어야 합니다." }),
});

type LoginSchemaType = z.infer<typeof LoginSchema>;

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const successMessage = (location.state as any)?.message;

  const form = useForm<LoginSchemaType>({
    resolver: zodResolver(LoginSchema),
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });

  const handleLogin = async (data: LoginSchemaType) => {
    const { email, password } = data;
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch {
      form.setError("root", { message: "아이디 혹은 비밀번호가 틀렸습니다." });
    }
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await setPersistence(auth, browserSessionPersistence);
      await signInWithPopup(auth, provider);
      navigate("/");
    } catch (err: any) {
      form.setError("root", { message: `구글 로그인 실패: ${err.code}` });
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-slate-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">로그인</CardTitle>
        </CardHeader>
        <CardContent>
          {successMessage && (
            <p className="mb-4 text-sm text-center text-green-600 bg-green-50 rounded-md py-2 px-3">
              {successMessage}
            </p>
          )}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleLogin)} className="flex flex-col gap-5">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>이메일</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="example@email.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>비밀번호</FormLabel>
                    <FormControl>
                      <Input type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {form.formState.errors.root && (
                <p className="text-sm font-medium text-red-500">
                  {form.formState.errors.root.message}
                </p>
              )}

              <Button type="submit" className="w-full mt-2" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "로그인 중..." : "로그인"}
              </Button>
            </form>

            <Button
              className="w-full mt-3 relative justify-center"
              variant="outline"
              onClick={handleGoogleLogin}
            >
              <FaGoogle className="absolute left-4" />
              <span>구글 로그인</span>
            </Button>

            <p className="text-center text-sm text-gray-500 mt-4">
              계정이 없으신가요?{" "}
              <Link to="/signUp" className="font-medium text-black underline">
                회원가입
              </Link>
            </p>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
