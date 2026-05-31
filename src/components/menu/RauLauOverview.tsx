import Link from "next/link";
import DishCarousel from "@/components/menu/DishCarousel";
import { hotpotDishes, vegDishes } from "@/lib/menuData";

export default function RauLauOverview() {
  return (
    <section
      id="rau"
      aria-label="Rau củ và lẩu nóng Mộc Nướng"
      className="py-[var(--spacing-section)] px-5 md:px-16 max-w-[1440px] mx-auto scroll-mt-40"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
        <div className="max-w-xl">
          <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.2em] block mb-3">
            Garden &amp; Fire
          </span>
          <h2 className="text-3xl md:text-[40px] font-bold text-primary leading-tight tracking-tight">
            Rau Củ &amp; Lẩu Nóng
          </h2>
        </div>
        <p className="max-w-sm text-secondary text-base border-l-2 border-accent-rust/20 pl-6">
          Cân bằng cho bữa tiệc nướng bằng vị thanh mát của rau củ vườn nhà và
          những nồi lẩu nóng hổi, đậm đà.
        </p>
      </div>

      <div className="space-y-14 md:space-y-16">
        <DishCarousel
          eyebrow="The Soul of Hotpot"
          title="Nồi Lẩu Nổi Bật"
          items={hotpotDishes.slice(0, 6)}
          rows={1}
          theme="light"
        />

        <DishCarousel
          eyebrow="Market Fresh"
          title="Rau, Nấm & Món Ăn Kèm"
          items={vegDishes.slice(0, 6)}
          rows={1}
          theme="light"
        />
      </div>

      <div className="mt-12 md:mt-16 flex justify-center">
        <Link
          href="/menu/rau-lau"
          className="inline-flex items-center gap-2 bg-primary text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-accent-rust transition-all shadow-xl shadow-primary/10"
        >
          Xem Tất Cả Rau &amp; Lẩu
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
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}
