"use client";

import { useRef } from "react";
import Image from "next/image";
import { images } from "@/lib/images";

const hotpots = [
  {
    name: "Lẩu Bò Tươi Tự Do",
    price: "589k",
    description: "Bắp bò, bò viên, nấm và rau xanh nhúng nước dùng xương thảo mộc.",
    image: images.hotpotBeef,
  },
  {
    name: "Lẩu Gà Đen Nấm Rừng",
    price: "499k",
    description: "Gà đen, nấm rừng và vị thuốc Bắc nhẹ, nước dùng ngọt thanh.",
    image: images.hotpotChicken,
  },
  {
    name: "Lẩu Thái Hải Sản",
    price: "599k",
    description: "Vị chua cay đặc trưng, tôm mực cua nghêu tươi và rau ăn lẩu.",
    image: images.hotpotThai,
  },
  {
    name: "Lẩu Riêu Cua Bắp Bò",
    price: "589k",
    description: "Riêu cua đồng béo thơm, bắp bò, đậu hũ, cà chua và rau sống.",
    image: images.hotpotCrab,
  },
  {
    name: "Lẩu Ếch Măng Cay",
    price: "489k",
    description: "Ếch chắc thịt nấu măng cay, lá lốt, rau muống và nấm tươi.",
    image: images.hotpotFrog,
  },
  {
    name: "Lẩu Cá Thác Lác",
    price: "459k",
    description: "Chả cá thác lác dai ngọt, khổ qua, thì là và nước dùng trong.",
    image: images.hotpotFishCake,
  },
];

export default function HotpotCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = track.clientWidth * 0.8 * direction;
    track.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section
      id="tinh-hoa-lau"
      aria-label="Bộ sưu tập lẩu được yêu thích"
      className="scroll-mt-40"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 md:mb-16">
        <div>
          <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.2em] block mb-2">
            The Soul of Greens &amp; Hotpot
          </span>
          <h2 className="text-3xl md:text-[40px] font-bold leading-tight">
            Tinh Hoa Rau Xanh &amp; Nồi Lẩu
          </h2>
        </div>
        <div className="flex gap-4 shrink-0">
          <button
            type="button"
            aria-label="Xem nồi lẩu trước"
            onClick={() => scrollBy(-1)}
            className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/15 flex items-center justify-center text-white hover:bg-white hover:text-primary transition-all"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Xem nồi lẩu tiếp theo"
            onClick={() => scrollBy(1)}
            className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/15 flex items-center justify-center text-white hover:bg-white hover:text-primary transition-all"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex gap-6 md:gap-8 overflow-x-auto pb-6 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {hotpots.map((item) => (
          <article
            key={item.name}
            className="group snap-start min-w-[300px] md:min-w-[420px]"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
              <Image
                alt={`${item.name} — ${item.description}`}
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                src={item.image}
                fill
                sizes="(max-width: 768px) 300px, 420px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent flex flex-col justify-end p-8">
                <div className="flex justify-between items-end gap-3">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold mb-1">
                      {item.name}
                    </h3>
                    <p className="text-white/60 text-sm leading-snug">
                      {item.description}
                    </p>
                  </div>
                  <strong className="text-accent-rust font-bold text-xl shrink-0">
                    {item.price}
                  </strong>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
