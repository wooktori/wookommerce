import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/firebase";
import { useAuth } from "@/context/AuthContext";
import { createProduct, updateProduct } from "@/services/productService";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ImagePlus, X } from "lucide-react";

const ProductSchema = z.object({
  title: z.string().min(2, "상품명은 최소 2자 이상이어야 합니다."),
  description: z.string().min(10, "상품 설명은 최소 10자 이상이어야 합니다."),
  price: z
    .number({ error: "가격을 입력하세요." })
    .positive("유효한 가격을 입력하세요."),
});

type ProductFormData = z.infer<typeof ProductSchema>;

export default function ProductForm() {
  const { id } = useParams<{ id?: string }>();
  const isEdit = !!id;
  const navigate = useNavigate();
  const { user } = useAuth();

  const [keepImages, setKeepImages] = useState<string[]>([]);
  const [deletedImages, setDeletedImages] = useState<string[]>([]);
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [newPreviews, setNewPreviews] = useState<string[]>([]);
  const [imageError, setImageError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 언마운트 시 blob URL 해제 (newPreviews 변경 때마다 실행하면 기존 URL이 조기 해제됨)
  const newPreviewsRef = useRef<string[]>([]);
  newPreviewsRef.current = newPreviews;
  useEffect(() => {
    return () => {
      newPreviewsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const form = useForm<ProductFormData>({
    resolver: zodResolver(ProductSchema),
    mode: "onChange",
    defaultValues: { title: "", description: "", price: 0 },
  });

  // 수정 모드 - 기존 데이터 로드
  useEffect(() => {
    if (!isEdit || !id) return;
    getDoc(doc(db, "products", id)).then((snap) => {
      if (!snap.exists()) return;
      const data = snap.data();
      setKeepImages(data.images ?? []);
      form.reset({
        title: data.title ?? "",
        description: data.description ?? "",
        price: data.price ?? 0,
      });
    });
  }, [id, isEdit, form]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setNewFiles((prev) => [...prev, ...files]);
    setNewPreviews((prev) => [...prev, ...files.map((f) => URL.createObjectURL(f))]);
    setImageError("");
    e.target.value = "";
  };

  const removeKeepImage = (url: string) => {
    setKeepImages((prev) => prev.filter((u) => u !== url));
    setDeletedImages((prev) => [...prev, url]);
  };

  const removeNewFile = (index: number) => {
    URL.revokeObjectURL(newPreviews[index]);
    setNewFiles((prev) => prev.filter((_, i) => i !== index));
    setNewPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const totalImages = keepImages.length + newFiles.length;

  const onSubmit = async (data: ProductFormData) => {
    if (totalImages === 0) {
      setImageError("상품 이미지를 최소 1장 이상 등록해야 합니다.");
      return;
    }
    if (!user) return;
    setSubmitting(true);
    try {
      const numericData = { title: data.title, description: data.description, price: data.price };
      if (isEdit && id) {
        await updateProduct(id, numericData, newFiles, keepImages, deletedImages);
      } else {
        await createProduct(numericData, newFiles, {
          uid: user.uid,
          name: user.displayName ?? "판매자",
        });
      }
      navigate("/seller/products");
    } catch {
      form.setError("root", { message: "저장 중 오류가 발생했습니다." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">{isEdit ? "상품 수정" : "상품 등록"}</h1>
        <p className="text-sm text-gray-500 mt-1">
          {isEdit ? "상품 정보를 수정해주세요." : "새로운 상품을 등록해주세요."}
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">
          {/* 이미지 업로드 */}
          <div>
            <p className="text-sm font-medium mb-2">
              상품 이미지 <span className="text-red-500">*</span>
            </p>
            <div className="flex flex-wrap gap-3">
              {keepImages.map((url) => (
                <div key={url} className="relative w-24 h-24 border rounded overflow-hidden group">
                  <img src={url} alt="상품 이미지" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeKeepImage(url)}
                    className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
              {newPreviews.map((src, i) => (
                <div key={src} className="relative w-24 h-24 border rounded overflow-hidden group">
                  <img src={src} alt="새 이미지" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeNewFile(i)}
                    className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-24 h-24 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center text-gray-400 hover:border-gray-400 hover:text-gray-500 transition-colors"
              >
                <ImagePlus size={20} />
                <span className="text-xs mt-1">추가</span>
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFileChange}
            />
            {imageError && <p className="text-sm text-red-500 mt-1">{imageError}</p>}
          </div>

          {/* 상품명 */}
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>상품명</FormLabel>
                <FormControl>
                  <Input placeholder="상품명을 입력하세요" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* 가격 */}
          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>가격 (원)</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="0"
                    value={field.value === 0 ? "" : field.value}
                    onChange={(e) => field.onChange(e.target.valueAsNumber)}
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* 상세 설명 */}
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>상품 설명</FormLabel>
                <FormControl>
                  <textarea
                    rows={6}
                    placeholder="상품에 대한 상세한 설명을 입력하세요"
                    className="w-full border rounded-md px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-black"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {form.formState.errors.root && (
            <p className="text-sm text-red-500">{form.formState.errors.root.message}</p>
          )}

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => navigate("/seller/products")}
            >
              취소
            </Button>
            <Button type="submit" className="flex-1" disabled={submitting}>
              {submitting ? "저장 중..." : isEdit ? "수정하기" : "등록하기"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
