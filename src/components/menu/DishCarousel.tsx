"use client";

import { useRef } from "react";
import Image from "next/image";

export type Dish = {
  name: string;
  price: string;
  description: string;
  image: string;
  tag?: string;
};

type DishCarouselProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  items: Dish[];
  /** 1 = một hàng cuộn ngang; 2 = hai hàng trên desktop (mobile vẫn 1 hàng) */
  rows?: 1 | 2;
  /** nền sáng (light) hay nền tối (dark) để chọn màu card phù hợp */
  theme?: "light" | "dark";
};

export default function DishCarousel({
  id,
  eyebrow,
  title,
  items,
  rows = 1,
  theme = "dark",
}: DishCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCards = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: track.clientWidth * 0.8 * direction, behavior: "smooth" });
  };

  const isDark = theme === "dark";

  const headingColor = isDark ? "text-white" : "text-primary";
  const navBtn = isDark
    ? "border-white/20 text-white hover:bg-white hover:text-primary"
    : "border-primary/20 text-primary hover:bg-primary hover:text-white hover:border-primary";

  const cardBg = isDark
    ? "bg-white/5 border-white/10 hover:bg-white/10"
    : "bg-surface border-primary/5 shadow-sm hover:shadow-xl";
  const nameColor = isDark ? "text-white" : "text-primary";
  const descColor = isDark ? "text-white/50" : "text-secondary";
  const dividerColor = isDark ? "border-white/10" : "border-primary/5";

  return (
    <section id={id} aria-label={title} className="scroll-mt-44">
      {/* Header + nav */}
      <div className="flex items-end justify-between gap-4 mb-8 md:mb-10">
        <div>
          {eyebrow && (
            <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.25em] block mb-3">
              {eyebrow}
            </span>
          )}
          <h2 className={`text-2xl md:text-[32px] font-bold leading-tight tracking-tight ${headingColor}`}>
            {title}
          </h2>
        </div>
        <div className="flex gap-3 shrink-0">
          <button
            type="button"
            aria-label="Xem món trước"
            onClick={() => scrollByCards(-1)}
            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all ${navBtn}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Xem món tiếp theo"
            onClick={() => scrollByCards(1)}
            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all ${navBtn}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        className="-mx-5 px-5 md:mx-0 md:px-0 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        <div
          className={`grid grid-flow-col auto-cols-[78%] sm:auto-cols-[300px] md:auto-cols-[256px] gap-5 ${
            rows === 2 ? "grid-rows-1 md:grid-rows-2" : "grid-rows-1"
          }`}
        >
          {items.map((item, index) => (
            <article
              key={`${item.name}-${index}`}
              className={`group snap-start flex flex-col rounded-2xl overflow-hidden border transition-all ${cardBg}`}
            >
              <figure className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={`${item.name} — ${item.description}`}
                  fill
                  sizes="(max-width: 768px) 78vw, 256px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {item.tag && (
                  <span className="absolute top-3 left-3 px-3 py-1 bg-accent-rust text-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg">
                    {item.tag}
                  </span>
                )}
              </figure>

              <div className="flex flex-col flex-1 p-5">
                <h3 className={`text-base md:text-lg font-bold leading-tight mb-1.5 ${nameColor}`}>
                  {item.name}
                </h3>
                <p className={`text-sm leading-relaxed line-clamp-2 mb-4 flex-1 ${descColor}`}>
                  {item.description}
                </p>
                <div className={`flex items-center justify-between gap-3 pt-3 border-t ${dividerColor}`}>
                  <strong className="text-accent-rust font-bold text-lg">{item.price}</strong>
                  <a
                    href="#booking-menu"
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent-rust px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-accent-rust-dark active:scale-95"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m6-6H6" />
                    </svg>
                    Đặt món
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
