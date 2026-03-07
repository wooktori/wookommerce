import { useInfiniteQuery } from "@tanstack/react-query";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "@/context/AuthContext";
import { fetchSellerProducts, deleteProduct } from "@/services/productService";
import type { Product } from "@/types/product";
import { Trash2, Pencil, Plus } from "lucide-react";
import type { DocumentSnapshot } from "firebase/firestore";

export default function SellerProducts() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { ref: bottomRef, inView } = useInView();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["seller-products", user?.uid],
    queryFn: ({ pageParam }) =>
      fetchSellerProducts(user!.uid, pageParam as DocumentSnapshot | undefined),
    initialPageParam: undefined as DocumentSnapshot | undefined,
    getNextPageParam: (lastPage) => lastPage.lastDoc ?? undefined,
    enabled: !!user,
  });

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const allProducts: Product[] =
    data?.pages.flatMap((p) => p.products) ?? [];

  const handleDelete = async (product: Product) => {
    if (!confirm(`"${product.title}" 상품을 삭제하시겠습니까?`)) return;
    setDeletingId(product.id);
    try {
      await deleteProduct(product);
      refetch();
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">내 상품 관리</h1>
          <p className="text-sm text-gray-500 mt-1">등록한 상품을 조회하고 관리하세요.</p>
        </div>
        <button
          onClick={() => navigate("/seller/products/new")}
          className="flex items-center gap-2 bg-black text-white px-4 py-2 text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          <Plus size={16} />
          상품 등록
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="animate-pulse bg-gray-100 aspect-[3/4] rounded" />
          ))}
        </div>
      ) : allProducts.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg mb-4">등록된 상품이 없습니다.</p>
          <button
            onClick={() => navigate("/seller/products/new")}
            className="text-sm underline text-gray-600"
          >
            첫 상품 등록하기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {allProducts.map((product) => (
            <div key={product.id} className="group relative">
              <div className="aspect-[3/4] overflow-hidden bg-gray-100 mb-3">
                {product.images[0] ? (
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300 text-sm">
                    이미지 없음
                  </div>
                )}
                {/* 액션 버튼 */}
                <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => navigate(`/seller/products/${product.id}/edit`)}
                    className="w-8 h-8 bg-white shadow rounded-full flex items-center justify-center hover:bg-gray-50"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(product)}
                    disabled={deletingId === product.id}
                    className="w-8 h-8 bg-white shadow rounded-full flex items-center justify-center hover:bg-red-50 text-red-500 disabled:opacity-50"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <h3 className="text-sm font-medium line-clamp-2">{product.title}</h3>
              <p className="text-sm font-bold mt-1">{product.price.toLocaleString()}원</p>
            </div>
          ))}
        </div>
      )}

      {/* 무한스크롤 감지 영역 */}
      <div ref={bottomRef} className="py-8 flex justify-center">
        {isFetchingNextPage && (
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        )}
        {!hasNextPage && allProducts.length > 0 && (
          <p className="text-xs text-gray-400">모든 상품을 불러왔습니다.</p>
        )}
      </div>
    </div>
  );
}
