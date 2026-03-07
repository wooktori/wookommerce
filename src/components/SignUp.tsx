import { auth, db } from "@/firebase";
import { createUserWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FirebaseError } from "firebase/app";
import { useNavigate, Link } from "react-router";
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

// NIST 비밀번호 정책
// 2종류 조합 → 10자 이상 / 3종류 조합 → 8자 이상
const EASY_SEQUENCES = [
  "1234567890", "0987654321", "abcdefghij", "qwertyuiop",
  "asdfghjkl", "zxcvbnm", "password", "iloveyou",
];

function countCharTypes(pw: string) {
  let count = 0;
  if (/[a-z]/.test(pw)) count++;
  if (/[A-Z]/.test(pw)) count++;
  if (/[0-9]/.test(pw)) count++;
  if (/[^a-zA-Z0-9]/.test(pw)) count++;
  return count;
}

function hasEasySequence(pw: string) {
  const lower = pw.toLowerCase();
  return EASY_SEQUENCES.some((seq) => {
    for (let i = 0; i <= seq.length - 4; i++) {
      if (lower.includes(seq.slice(i, i + 4))) return true;
    }
    return false;
  });
}

const SignUpSchema = z
  .object({
    name: z.string().min(2, { message: "이름은 최소 2자 이상이어야 합니다." }),
    email: z.email({ message: "올바른 이메일 주소를 입력하세요." }),
    role: z.enum(["buyer", "seller"], { message: "역할을 선택하세요." }),
    password: z
      .string()
      .min(8, { message: "비밀번호는 최소 8자 이상이어야 합니다." })
      .superRefine((pw, ctx) => {
        const types = countCharTypes(pw);
        if (types < 2) {
          ctx.addIssue({ code: "custom", message: "영문 대/소문자, 숫자, 특수문자 중 최소 2종류를 조합하세요." });
        }
        if (types === 2 && pw.length < 10) {
          ctx.addIssue({ code: "custom", message: "2종류 조합 시 비밀번호는 최소 10자 이상이어야 합니다." });
        }
        if (hasEasySequence(pw)) {
          ctx.addIssue({ code: "custom", message: "연속된 문자열(예: 1234, qwer)은 사용할 수 없습니다." });
        }
      }),
    checkPassword: z.string().min(1, { message: "비밀번호 확인을 입력하세요." }),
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
    mode: "onChange",
    defaultValues: { name: "", email: "", role: "buyer", password: "", checkPassword: "" },
  });

  const signUp = async (data: SignUpFormData) => {
    const { name, email, password, role } = data;
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: name });
      await setDoc(doc(db, "users", cred.user.uid), {
        uid: cred.user.uid,
        name,
        email,
        role,
        createdAt: serverTimestamp(),
      });
      await signOut(auth);
      navigate("/login", { state: { message: "회원가입이 완료되었습니다! 로그인해주세요." } });
    } catch (error) {
      if (error instanceof FirebaseError) {
        const msg =
          error.code === "auth/email-already-in-use"
            ? "이미 사용 중인 이메일입니다."
            : `회원가입 실패: ${error.code}`;
        form.setError("root", { message: msg });
      } else {
        form.setError("root", { message: "알 수 없는 오류가 발생했습니다." });
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">회원가입</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(signUp)} className="flex flex-col gap-5">
              {/* 이름 */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>이름</FormLabel>
                    <FormControl>
                      <Input placeholder="홍길동" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 이메일 */}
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

              {/* 역할 */}
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>가입 유형</FormLabel>
                    <div className="flex gap-3">
                      {(["buyer", "seller"] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => field.onChange(r)}
                          className={`flex-1 py-2 rounded-md border text-sm font-medium transition-colors ${field.value === r
                              ? "border-black bg-black text-white"
                              : "border-gray-300 text-gray-600 hover:border-gray-500"
                            }`}
                        >
                          {r === "buyer" ? "구매자" : "판매자"}
                        </button>
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 비밀번호 */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>비밀번호</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="8자 이상, 2종류 이상 조합" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 비밀번호 확인 */}
              <FormField
                control={form.control}
                name="checkPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>비밀번호 확인</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="비밀번호를 다시 입력하세요" {...field} />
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
                {form.formState.isSubmitting ? "처리 중..." : "가입하기"}
              </Button>

              <p className="text-center text-sm text-gray-500">
                이미 계정이 있으신가요?{" "}
                <Link to="/login" className="font-medium text-black underline">
                  로그인
                </Link>
              </p>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
