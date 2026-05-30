"use client";

import { useRef } from "react";
import { images } from "@/lib/images";

type Combo = {
  name: string;
  tag?: string;
  serves: string;
  price: string;
  description: string;
  image: string;
  featured?: boolean;
};

const combos: Combo[] = [
  {
    name: "Mộc Sum Vầy",
    serves: "2 – 3 người",
    price: "389.000đ",
    description:
      "Ba chỉ heo ướp sả, bò cuộn nấm kim châm, rau củ nướng và chén nước chấm chao đặc trưng.",
    image: images.heoGaParty,
  },
  {
    name: "Mộc Đoàn Viên",
    serves: "3 – 4 người",
    price: "689.000đ",
    description:
      "Set bò Mỹ than hoa, ba chỉ bò, lòng bò ướp chao kèm tháp bia mát lạnh cho buổi tụ họp.",
    image: images.comboBeerBBQ,
  },
  {
    name: "Mộc Thịnh Soạn",
    serves: "4 – 5 người",
    price: "914.000đ",
    description:
      "Tôm sú, mực ống, hàu phô mai cùng dẻ sườn bò — bản hoà tấu của biển khơi và lửa than.",
    image: images.menuOverviewSeafoodPlatter,
  },
  {
    name: "Mộc Biệt Đãi",
    tag: "Bán chạy",
    serves: "5 – 6 người",
    price: "1.250.000đ",
    description:
      "Thăn bò Wagyu A5 vân mỡ tuyệt mỹ kết hợp hải sản cao cấp đánh bắt trong ngày.",
    image: images.menuOverviewCombo,
    featured: true,
  },
  {
    name: "Mộc Tương Phùng",
    serves: "6 – 8 người",
    price: "1.690.000đ",
    description:
      "Mâm nướng thịnh soạn gồm sườn bò, ba chỉ bò Mỹ, tôm càng và set rau vườn tươi mỗi sáng.",
    image: images.beefParty,
  },
  {
    name: "Mộc Đại Tiệc",
    serves: "8 – 10 người",
    price: "1.960.000đ",
    description:
      "Đại tiệc trọn vị: bò Wagyu, hải sản tươi sống và lẩu thố nóng hổi cho cả đại gia đình.",
    image: images.menuOverviewHotpotSeafood,
  },
];

export default function ComboSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCards = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = track.clientWidth * 0.8 * direction;
    track.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section
      id="combo"
      aria-label="Combo trứ danh Mộc Nướng"
      className="py-[var(--spacing-section)] px-5 md:px-16 max-w-[1440px] mx-auto scroll-mt-40"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div className="max-w-xl">
          <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.2em] block mb-3">
            Tuyển Chọn Đặc Biệt
          </span>
          <h2 className="text-3xl md:text-[40px] font-bold text-primary leading-tight tracking-tight">
            Combo Trứ Danh
          </h2>
          <p className="mt-4 text-secondary text-base">
            Mỗi combo là một chương trong câu chuyện về lửa và nguyên liệu, được
            chúng tôi sắp đặt để mang lại trải nghiệm trọn vẹn nhất.
          </p>
        </div>
        <div className="flex gap-4 shrink-0">
          <button
            type="button"
            aria-label="Xem combo trước"
            onClick={() => scrollByCards(-1)}
            className="w-12 h-12 rounded-full border border-primary/20 text-primary flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all"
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
            aria-label="Xem combo tiếp theo"
            onClick={() => scrollByCards(1)}
            className="w-12 h-12 rounded-full border border-primary/20 text-primary flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all"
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
        className="flex gap-6 overflow-x-auto pb-4 -mx-5 px-5 md:mx-0 md:px-0 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {combos.map((combo) => (
          <article
            key={combo.name}
            className={`group snap-start shrink-0 w-[280px] md:w-[calc((100%-72px)/4)] flex flex-col rounded-3xl overflow-hidden border transition-all duration-500 ${
              combo.featured
                ? "bg-primary border-primary shadow-2xl"
                : "bg-surface border-border-subtle/40 shadow-lg hover:shadow-2xl hover:-translate-y-1"
            }`}
          >
            <figure className="relative aspect-[4/3] overflow-hidden">
              <img
                alt={`${combo.name} — mâm nướng combo tại Mộc Nướng`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src={combo.image}
                loading="lazy"
              />
              {combo.tag && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-accent-rust text-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg">
                  {combo.tag}
                </span>
              )}
              <span
                className={`absolute bottom-4 left-4 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full backdrop-blur-md ${
                  combo.featured
                    ? "bg-white/15 text-white"
                    : "bg-primary/80 text-white"
                }`}
              >
                {combo.serves}
              </span>
            </figure>

            <div className="p-6 flex flex-col flex-1">
              <h3
                className={`text-xl font-bold mb-2 tracking-tight ${
                  combo.featured ? "text-white" : "text-primary"
                }`}
              >
                {combo.name}
              </h3>
              <p
                className={`text-sm leading-relaxed mb-5 flex-1 ${
                  combo.featured ? "text-white/70" : "text-secondary"
                }`}
              >
                {combo.description}
              </p>

              <div
                className={`flex items-center justify-between gap-3 pt-4 border-t ${
                  combo.featured ? "border-white/15" : "border-border-subtle/40"
                }`}
              >
                <div>
                  <span
                    className={`block text-[10px] uppercase tracking-widest mb-0.5 ${
                      combo.featured ? "text-white/50" : "text-secondary"
                    }`}
                  >
                    Chỉ từ
                  </span>
                  <strong className="text-accent-rust font-bold text-xl">
                    {combo.price}
                  </strong>
                </div>
                <button
                  type="button"
                  aria-label={`Đặt ${combo.name}`}
                  className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold transition-all active:scale-95 ${
                    combo.featured
                      ? "bg-accent-rust text-white hover:bg-accent-rust-dark"
                      : "bg-primary text-white hover:bg-accent-rust"
                  }`}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6v12m6-6H6"
                    />
                  </svg>
                  Đặt
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
