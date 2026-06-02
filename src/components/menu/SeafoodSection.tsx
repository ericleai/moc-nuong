import Image from "next/image";
import { images } from "@/lib/images";
import DishCarousel from "@/components/menu/DishCarousel";
import MenuNav from "@/components/menu/MenuNav";
import { seafoodDishes } from "@/lib/menuData";

export default function SeafoodSection() {
  return (
    <section
      id="hai-san"
      aria-label="Hải sản và món nóng Mộc Nướng"
      className="bg-primary text-white scroll-mt-40"
    >
      {/* Immersive Seafood Hero */}
      <header className="relative h-[60vh] md:h-[68vh] w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            alt="Hải sản tươi sống, lẩu hải sản và rau xanh trên bàn quán nướng Việt tại Mộc Nướng"
            className="object-cover"
            src={images.seafoodHero}
            fill
            priority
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
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-6 drop-shadow-sm">
              Hải Sản Nướng <br />
              Than Hoa Tươi Sống
            </h1>
            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-10 border-l-4 border-accent-rust pl-6">
              Trải nghiệm sự giao thoa mãnh liệt giữa độ tươi rói của đại
              dương, nồi lẩu nóng hổi và sức nóng rực rỡ từ than Binchotan thượng hạng.
            </p>
          </div>
        </div>
      </header>

      <MenuNav />

      <div className="max-w-[1440px] mx-auto px-5 md:px-16 py-[var(--spacing-section)] space-y-24">
        {/* Featured Seafood Platter */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <figure className="lg:col-span-7">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl fire-glow group">
              <Image
                alt="Mâm hải sản Mộc Biệt Đãi gồm bạch tuộc nướng, mực sa tế, hàu phô mai trên mâm gỗ"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                src={images.seafoodPlatter}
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
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Mâm Hải Sản <br />
              Mộc Biệt Đãi
            </h2>
            <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed">
              Một đại tiệc thịnh soạn quy tụ những tinh túy nhất từ đại dương:
              Bạch tuộc nướng giòn, mực sa tế cay nồng và hàu sữa phủ phô mai
              tan chảy.
            </p>
            <div className="flex items-center gap-8">
              <strong className="text-3xl font-bold text-accent-rust">
                950k
              </strong>
              <button className="border border-accent-rust text-accent-rust px-8 py-3 rounded-full text-sm font-semibold hover:bg-accent-rust hover:text-white transition-all shadow-xl shadow-accent-rust/10">
                Thêm Vào Menu
              </button>
            </div>
          </div>
        </article>

        {/* Vũ Điệu Của Lửa & Biển Cả — subsection from prototype */}
        <section aria-label="Nghệ thuật nướng hải sản">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
                Artisan Charcoal Grill
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight">
                Vũ Điệu Của Lửa
                <br />
                & Biển Cả
              </h2>
              <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed">
                Quan sát sự biến chuyển diệu kỳ khi Sò Điệp Mỡ Hành và Tôm
                Càng Sa Tế bắt đầu sôi sùng sục trên bếp than đỏ rực. Tiếng
                xèo xèo cùng hương thơm biển ngất ngây tỏa ra mãnh liệt,
                chứng cho nghệ thuật xử lý hải sản tươi: nướng, hấp, xào sốt và nhúng lẩu.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3 text-white/80">
                  <svg
                    className="w-5 h-5 text-accent-rust shrink-0 mt-0.5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                  <span>
                    Hải sản đánh bắt trong ngày, cam kết tươi sống 100%.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-white/80">
                  <svg
                    className="w-5 h-5 text-accent-rust shrink-0 mt-0.5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                  <span>
                    Sốt chấm độc quyền từ thảo mộc thiên nhiên.
                  </span>
                </li>
              </ul>
            </div>
            <figure className="lg:col-span-7">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group">
                <Image
                  alt="Nồi lẩu cua nghêu hải sản với rau xanh và nước dùng chua cay nóng hổi"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  src={images.seafoodFeature}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
            </figure>
          </div>
        </section>

        {/* Thực Đơn Hải Sản — slider đầy đủ */}
        <DishCarousel
          id="thuc-don-hai-san"
          eyebrow="Tuyển chọn biển khơi"
          title="Thực Đơn Hải Sản Đa Vị"
          items={seafoodDishes}
          rows={2}
          theme="dark"
        />
      </div>
    </section>
  );
}
