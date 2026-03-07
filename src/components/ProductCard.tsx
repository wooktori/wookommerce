import { Heart } from "lucide-react";
import { useState } from "react";

export const ProductCard = ({ product }: { product: any }) => {
  const [wished, setWished] = useState(false);

  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden mb-4 bg-gray-100 aspect-[3/4]">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
        />

        {/* 위시리스트 버튼 */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setWished((w) => !w);
          }}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white"
        >
          <Heart
            size={15}
            className={wished ? "fill-red-500 text-red-500" : "text-gray-500"}
          />
        </button>

        {/* 배지 */}
        {product.badges.length > 0 && (
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {product.badges.map((badge: string, index: number) => (
              <span
                key={index}
                className={`text-[10px] px-2 py-0.5 font-bold tracking-wider ${
                  badge === "BEST"
                    ? "bg-black text-white"
                    : badge === "NEW"
                    ? "bg-indigo-600 text-white"
                    : badge === "주문폭주"
                    ? "bg-red-500 text-white"
                    : "bg-gray-700 text-white"
                }`}
              >
                {badge}
              </span>
            ))}
          </div>
        )}

        {/* 빠른 담기 버튼 */}
        <div className="absolute bottom-0 inset-x-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button className="w-full py-3 bg-black/85 backdrop-blur-sm text-white text-xs font-medium tracking-widest hover:bg-black transition-colors">
            장바구니 담기
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1 px-0.5">
        <h3 className="text-sm text-gray-800 line-clamp-2 leading-snug">
          {product.name}
        </h3>
        <div className="flex items-baseline gap-1.5 mt-0.5">
          {product.discount && (
            <span className="text-red-500 font-bold text-sm">{product.discount}%</span>
          )}
          <span className="font-bold text-gray-900">
            {product.price.toLocaleString()}원
          </span>
        </div>
        {product.originalPrice && (
          <span className="text-xs text-gray-400 line-through">
            {product.originalPrice.toLocaleString()}원
          </span>
        )}
      </div>
    </div>
  );
};
