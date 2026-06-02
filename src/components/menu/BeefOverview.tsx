import Link from "next/link";
import DishCarousel from "@/components/menu/DishCarousel";
import { beefDishes } from "@/lib/menuData";

export default function BeefOverview() {
  return (
    <section
      id="bo"
      aria-label="Bò nướng thượng hạng Mộc Nướng"
      className="py-[var(--spacing-section)] bg-primary text-white overflow-hidden scroll-mt-40"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
            The Grill Master&apos;s Selection
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Bò Nướng Thượng Hạng
          </h2>
        </div>

        <DishCarousel
          eyebrow="Tuyển chọn tiêu biểu"
          title="Món Bò Nổi Bật"
          items={beefDishes.slice(0, 8)}
          rows={1}
          theme="dark"
        />

        <div className="mt-12 md:mt-16 flex justify-center">
          <Link
            href="/menu/bo-thuong-hang"
            className="inline-flex items-center gap-2 border border-white/30 text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-white hover:text-primary transition-all"
          >
            Xem Tất Cả Món Bò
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
