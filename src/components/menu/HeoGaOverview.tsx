import Link from "next/link";
import DishCarousel from "@/components/menu/DishCarousel";
import { heoGaDishes } from "@/lib/menuData";

export default function HeoGaOverview() {
  return (
    <section
      id="heo-ga"
      aria-label="Heo và gà than hoa Mộc Nướng"
      className="py-[var(--spacing-section)] px-5 md:px-16 max-w-[1440px] mx-auto scroll-mt-40"
    >
      <div>
        <div className="text-center mb-12 md:mb-16">
          <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
            Artisan Collection
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight tracking-tight">
            Heo &amp; Gà Than Hoa
          </h2>
        </div>

        <DishCarousel
          eyebrow="Tuyển chọn tiêu biểu"
          title="Món Heo & Gà Nổi Bật"
          items={heoGaDishes.slice(0, 8)}
          rows={1}
          theme="light"
        />

        <div className="mt-12 md:mt-16 flex justify-center">
          <Link
            href="/menu/heo-ga"
            className="inline-flex items-center gap-2 bg-primary text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-accent-rust transition-all shadow-xl shadow-primary/10"
          >
            Xem Tất Cả Heo &amp; Gà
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
      </div>
    </section>
  );
}
