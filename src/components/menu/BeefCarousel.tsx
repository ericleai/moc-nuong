"use client";

import { useRef } from "react";
import Image from "next/image";
import { images } from "@/lib/images";

const featuredBeef = [
  {
    name: "Sườn Bò Mỹ Than Hoa",
    price: "480k",
    image: images.beefRibs,
  },
  {
    name: "Wagyu Cháy Cạnh",
    price: "890k",
    image: images.beefWagyuChar,
  },
  {
    name: "Dẻ Sườn Mộc",
    price: "285k",
    image: images.beefDeSuon,
  },
  {
    name: "Ba Chỉ Bò Mỹ",
    price: "245k",
    image: images.beefBellyPlain,
  },
  {
    name: "Lõi Vai Bò Úc",
    price: "320k",
    image: images.beefOysterBlade,
  },
  {
    name: "Bò Tảng Tiêu Đen",
    price: "365k",
    image: images.beefCubesPepper,
  },
  {
    name: "Diềm Thăn Bò",
    price: "295k",
    image: images.beefSkirtSteak,
  },
  {
    name: "Mông Bò Muối Tiêu",
    price: "335k",
    image: images.beefPicanha,
  },
];

export default function BeefCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = track.clientWidth * 0.8 * direction;
    track.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section aria-label="Thực đơn bò nướng signature" id="signature-beef">
      <div className="flex justify-between items-end mb-12 gap-4">
        <div>
          <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
            Artisan Grilling
          </span>
          <h2 className="text-3xl md:text-[40px] font-bold leading-tight">
            Thực Đơn Bò Thượng Hạng
          </h2>
        </div>
        <div className="flex gap-4 shrink-0">
          <button
            type="button"
            aria-label="Xem món trước"
            onClick={() => scrollBy(-1)}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-accent-rust hover:border-accent-rust transition-all"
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
            aria-label="Xem món tiếp theo"
            onClick={() => scrollBy(1)}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-accent-rust hover:border-accent-rust transition-all"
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
        className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {featuredBeef.map((item) => (
          <article
            key={item.name}
            className="group snap-start min-w-[280px] md:min-w-[400px] rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
          >
            <figure className="relative aspect-[4/3] overflow-hidden">
              <Image
                alt={`${item.name} nướng than hoa tại Mộc Nướng`}
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                src={item.image}
                fill
                sizes="(max-width: 768px) 280px, 400px"
              />
            </figure>
            <div className="p-6 flex justify-between items-start gap-3">
              <div>
                <h3 className="text-lg md:text-xl font-bold uppercase tracking-wide mb-2">
                  {item.name}
                </h3>
                <strong className="text-accent-rust font-bold text-lg">
                  {item.price}
                </strong>
              </div>
              <button
                type="button"
                aria-label={`Thêm ${item.name} vào lựa chọn`}
                className="text-white/40 hover:text-accent-rust transition-colors shrink-0"
              >
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v6m3-3H9m9 0a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
