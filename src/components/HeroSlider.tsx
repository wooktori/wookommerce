import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { HERO_BANNERS } from "../data";

export const HeroSlider = () => {
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextBanner = () =>
    setCurrentBanner((prev) => (prev + 1) % HERO_BANNERS.length);
  const prevBanner = () =>
    setCurrentBanner((prev) => (prev === 0 ? HERO_BANNERS.length - 1 : prev - 1));

  return (
    <section className="relative w-full h-[60vh] md:h-[85vh] overflow-hidden">
      {HERO_BANNERS.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentBanner === index ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10" />
          <img
            src={banner.image}
            alt={banner.title}
            className="object-cover w-full h-full scale-105"
            style={{
              transform: currentBanner === index ? "scale(1)" : "scale(1.05)",
              transition: "transform 6s ease-out",
            }}
          />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white text-center px-4">
            <p
              className="text-xs md:text-sm mb-5 tracking-[0.3em] font-light uppercase opacity-90"
              style={{
                opacity: currentBanner === index ? 1 : 0,
                transform: currentBanner === index ? "translateY(0)" : "translateY(12px)",
                transition: "opacity 0.8s 0.3s ease, transform 0.8s 0.3s ease",
              }}
            >
              {banner.subtitle}
            </p>
            <h2
              className="text-4xl md:text-7xl font-bold tracking-tight mb-8 leading-tight"
              style={{
                opacity: currentBanner === index ? 1 : 0,
                transform: currentBanner === index ? "translateY(0)" : "translateY(16px)",
                transition: "opacity 0.8s 0.5s ease, transform 0.8s 0.5s ease",
              }}
            >
              {banner.title}
            </h2>
            <button
              className="border border-white/80 px-10 py-3 text-xs font-medium tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300 uppercase"
              style={{
                opacity: currentBanner === index ? 1 : 0,
                transform: currentBanner === index ? "translateY(0)" : "translateY(12px)",
                transition: "opacity 0.8s 0.7s ease, transform 0.8s 0.7s ease",
              }}
            >
              Shop Now
            </button>
          </div>
        </div>
      ))}

      {/* 슬라이드 컨트롤 */}
      <button
        onClick={prevBanner}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 flex items-center justify-center text-white border border-white/40 hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={nextBanner}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 flex items-center justify-center text-white border border-white/40 hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm"
      >
        <ChevronRight size={20} />
      </button>

      {/* 슬라이드 카운터 + 인디케이터 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-4">
        <div className="flex gap-1.5">
          {HERO_BANNERS.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentBanner(index)}
              className={`h-0.5 transition-all duration-500 ${
                currentBanner === index ? "w-10 bg-white" : "w-4 bg-white/40"
              }`}
            />
          ))}
        </div>
        <span className="text-white/60 text-xs tracking-[0.2em] font-light">
          {String(currentBanner + 1).padStart(2, "0")} / {String(HERO_BANNERS.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
};
