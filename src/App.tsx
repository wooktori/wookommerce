import Header from "./components/Header";
import { PRODUCTS } from "./data";
import { ProductCard } from "./components/ProductCard";
import { HeroSlider } from "./components/HeroSlider";
import { PromotionBanner } from "./components/PromotionBanner";
import { Footer } from "./components/Footer";

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="text-center mb-12">
      <p className="text-xs tracking-[0.35em] text-gray-400 mb-3 uppercase">{subtitle}</p>
      <h2 className="text-2xl md:text-3xl font-bold tracking-widest text-gray-900">{title}</h2>
      <div className="flex items-center justify-center gap-3 mt-4">
        <span className="w-8 h-px bg-gray-300" />
        <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
        <span className="w-8 h-px bg-gray-300" />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-white pb-20">
      <Header />

      <main>
        <HeroSlider />

        {/* WEEKLY BEST Section */}
        <section className="max-w-7xl mx-auto px-4 mt-20 md:mt-32">
          <SectionHeader title="WEEKLY BEST" subtitle="7일간 가장 인기있는 상품" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
            {PRODUCTS.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* BEST ITEM Section */}
        <section className="max-w-7xl mx-auto px-4 mt-20 md:mt-32">
          <SectionHeader title="BEST ITEM" subtitle="지금 제일 잘나가는 상품" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
            {PRODUCTS.slice(4, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* NEW ARRIVALS Section */}
        <section className="max-w-7xl mx-auto px-4 mt-20 md:mt-32">
          <SectionHeader title="NEW ARRIVALS" subtitle="매일 오전 10시 오픈하는 신상품" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
            {[PRODUCTS[1], PRODUCTS[3], PRODUCTS[5], PRODUCTS[6]].map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <PromotionBanner />
      </main>

      <Footer />
    </div>
  );
}
