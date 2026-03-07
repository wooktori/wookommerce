export const PromotionBanner = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 mt-20 md:mt-32">
      <div className="relative overflow-hidden group cursor-pointer">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000"
          alt="Promotion"
          className="w-full h-[280px] md:h-[460px] object-cover brightness-50 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-center md:justify-between px-8 md:px-20">
          {/* 왼쪽 텍스트 */}
          <div className="text-white text-center md:text-left">
            <p className="text-xs tracking-[0.4em] mb-4 opacity-70 uppercase">Limited Offer</p>
            <h3 className="text-3xl md:text-6xl font-bold leading-tight mb-3">
              MENS<br />WEAR SALE
            </h3>
            <p className="text-sm md:text-base opacity-70 font-light">
              최대 <span className="text-white font-bold text-xl md:text-3xl opacity-100">50%</span> 할인 이벤트 진행중
            </p>
          </div>

          {/* 오른쪽 버튼 */}
          <div className="mt-8 md:mt-0">
            <button className="inline-flex items-center gap-3 border border-white/60 text-white px-8 md:px-12 py-3 md:py-4 text-xs tracking-[0.3em] uppercase hover:bg-white hover:text-black transition-all duration-300 font-medium">
              Shop Now
              <span className="w-4 h-px bg-current" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
