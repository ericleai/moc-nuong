import Link from "next/link";
import Image from "next/image";
import { images } from "@/lib/images";
import DishCarousel from "@/components/menu/DishCarousel";
import { seafoodDishes } from "@/lib/menuData";

export default function SeafoodOverview() {
  return (
    <section
      id="hai-san"
      aria-label="Hải sản biển khơi Mộc Nướng"
      className="bg-primary text-white overflow-hidden scroll-mt-40"
    >
      {/* Immersive Seafood Intro */}
      <div className="relative h-[60vh] md:h-[80vh] w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            alt="Hải sản tươi sống nướng trên bếp than Binchotan rực lửa tại Mộc Nướng"
            className="object-cover"
            src={images.menuOverviewSeafoodHero}
            fill
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
        </div>
        <div className="relative z-10 px-5 md:px-16 max-w-[1440px] mx-auto w-full">
          <div className="max-w-2xl">
            <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
              Deep Sea Essence
            </span>
            <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-8 tracking-tight">
              Tinh Hoa <br />
              Biển Khơi &amp; Lửa
            </h2>
            <p className="text-white/80 text-base md:text-xl leading-relaxed mb-10 border-l-4 border-accent-rust pl-6 max-w-xl">
              Trải nghiệm sự giao thoa mãnh liệt giữa độ tươi rói của đại dương
              và sức nóng rực rỡ từ than Binchotan thượng hạng. Từng thớ hải sản
              được &ldquo;đánh thức&rdquo; bởi lửa hồng, giữ trọn vị ngọt tự
              nhiên.
            </p>
            <Link
              href="/menu/hai-san"
              className="inline-block bg-accent-rust text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-white hover:text-primary transition-all"
            >
              Khám Phá Hải Sản
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 md:px-16 py-[var(--spacing-section)] space-y-24">
        {/* Featured Seafood Platter */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <figure className="lg:col-span-7">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl fire-glow group">
              <Image
                alt="Mâm Hải Sản Mộc Biệt Đãi gồm bạch tuộc nướng, mực sa tế và hàu phô mai trên mâm gỗ"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                src={images.menuOverviewSeafoodPlatter}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="absolute top-6 left-6 bg-accent-rust text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                Đặc Sản Nhà Mộc
              </div>
            </div>
          </figure>
          <div className="lg:col-span-5">
            <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.2em] block mb-4">
              Signature Seafood Feast
            </span>
            <h3 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Mâm Hải Sản <br />
              Mộc Biệt Đãi
            </h3>
            <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed">
              Một đại tiệc thịnh soạn quy tụ những tinh túy nhất từ đại dương:
              Bạch tuộc nướng giòn, mực sa tế cay nồng và hàu sữa phủ phô mai tan
              chảy. Hoàn hảo cho những cuộc vui sum vầy.
            </p>
            <div className="flex items-center gap-8">
              <strong className="text-3xl font-bold text-accent-rust">
                950k
              </strong>
              <Link
                href="/menu/hai-san"
                className="border border-accent-rust text-accent-rust px-8 py-3 rounded-full text-sm font-semibold hover:bg-accent-rust hover:text-white transition-all shadow-xl shadow-accent-rust/10"
              >
                Xem Chi Tiết
              </Link>
            </div>
          </div>
        </article>

        {/* Curated slider preview */}
        <DishCarousel
          eyebrow="Tuyển chọn tiêu biểu"
          title="Thực Đơn Hải Sản Nướng"
          items={seafoodDishes.slice(0, 8)}
          rows={1}
          theme="dark"
        />

        <div className="flex justify-center">
          <Link
            href="/menu/hai-san"
            className="inline-flex items-center gap-2 border border-white/30 text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-white hover:text-primary transition-all"
          >
            Xem Tất Cả Hải Sản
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
