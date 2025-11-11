import { auth } from "@/firebase";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FirebaseError } from "firebase/app";
import { useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const SignUpSchema = z
  .object({
    email: z.email({ message: "올바른 이메일 주소를 입력하세요." }),
    password: z
      .string()
      .min(8, { message: "비밀번호는 최소 8자 이상이어야 합니다." }),
    checkPassword: z
      .string()
      .min(8, { message: "비밀번호 확인은 최소 8자 이상이어야 합니다." }),
  })
  .refine((data) => data.password === data.checkPassword, {
    message: "비밀번호가 일치하지 않습니다.",
    path: ["checkPassword"],
  });

type SignUpFormData = z.infer<typeof SignUpSchema>;

export default function SignUp() {
  const navigate = useNavigate();

  const form = useForm<SignUpFormData>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      email: "",
      password: "",
      checkPassword: "",
    },
  });

  const signUp = async (data: SignUpFormData) => {
    const { email, password } = data;
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      // firebase는 회원가입 후 바로 로그인 상태이기 때문에 로그아웃을 따로 처리해줘야함.
      await signOut(auth);
      alert("회원가입이 완료되었습니다!");
      navigate("/login");
      console.log("✅ 회원가입 성공:", data);
    } catch (error) {
      if (error instanceof FirebaseError) {
        // ✅ FirebaseError 타입 안전하게 처리
        alert(`회원가입 실패: ${error.code}`);
        console.error("FirebaseError:", error.code, error.message);
      } else {
        // ✅ 혹시 모를 다른 오류 대비
        console.error("Unknown error:", error);
      }
    }
  };
  return (
    <div className="h-screen flex items-center justify-center bg-slate-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">회원가입</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(signUp)}
              className="space-y-4 flex flex-col gap-5"
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>이메일</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="example@email.com"
                        {...field}
                      />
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
                      <Input
                        type="password"
                        placeholder="8자 이상 입력하세요"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="checkPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>비밀번호 확인</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="8자 이상 입력하세요"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" variant="default" className="w-full mt-5">
                가입하기
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
