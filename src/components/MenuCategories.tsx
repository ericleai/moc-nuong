import Link from "next/link";
import Image from "next/image";
import { images } from "@/lib/images";

const categories = [
  {
    name: "Bò Thượng Hạng",
    count: "13 món",
    description: "Wagyu vân mỡ, sườn bò Mỹ và ba chỉ bò nướng than hoa cháy cạnh.",
    href: "/menu/bo-thuong-hang",
    image: images.beefRibs,
  },
  {
    name: "Heo & Gà",
    count: "8 món",
    description: "Sườn heo mật ong, ba chỉ cháy cạnh và gà nướng muối ớt thơm lừng.",
    href: "/menu/heo-ga",
    image: images.heoGaParty,
  },
  {
    name: "Hải Sản Biển Khơi",
    count: "8 món",
    description: "Tôm sú, bạch tuộc, hàu phô mai và lẩu hải sản tươi sống mỗi ngày.",
    href: "/menu/hai-san",
    image: images.seafoodPlatter,
  },
  {
    name: "Rau & Lẩu",
    count: "15 món",
    description: "Lẩu nóng đậm đà cùng rau rừng tươi mát, cân bằng cho bữa tiệc nướng.",
    href: "/menu/rau-lau",
    image: images.hotpotThai,
  },
];

export default function MenuCategories() {
  return (
    <section
      aria-label="Khám phá thực đơn Mộc Nướng"
      className="py-[var(--spacing-section)] px-5 md:px-16 max-w-[1440px] mx-auto"
    >
      {/* Section header — căn giữa, intro ngay dưới H2 */}
      <div className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
        <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
          Thực Đơn
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight tracking-tight mb-4">
          Khám Phá Thực Đơn
        </h2>
        <p className="text-secondary text-base md:text-lg leading-relaxed">
          Bốn nhóm món chủ đạo, từ bò Wagyu thượng hạng đến lẩu nóng và rau
          rừng — tất cả trên ngọn lửa than hoa.
        </p>
      </div>

      {/* Editorial overlay cards — template đồng nhất 4 nhóm */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {categories.map((cat) => (
          <article key={cat.name} className="group">
            <Link
              href={cat.href}
              className="relative block aspect-[4/5] rounded-3xl overflow-hidden shadow-lg shadow-black/5 ring-1 ring-primary/5 transition-shadow duration-500 hover:shadow-2xl hover:shadow-primary/10"
            >
              <Image
                src={cat.image}
                alt={`${cat.name} nướng than hoa tại Mộc Nướng`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Gradient phủ đáy để chữ trắng luôn đọc rõ */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/35 to-transparent" />

              {/* Badge số lượng món — thuộc tính nhận biết của nhóm */}
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-surface/90 backdrop-blur-sm text-primary text-[11px] font-bold tracking-wide">
                {cat.count}
              </span>

              {/* Nội dung phủ trên ảnh */}
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="text-xl md:text-2xl font-bold leading-tight tracking-tight mb-2">
                  {cat.name}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed line-clamp-2 mb-4">
                  {cat.description}
                </p>
                <span className="inline-flex items-center gap-2 text-accent-gold text-xs font-bold uppercase tracking-widest group-hover:gap-3.5 transition-all">
                  Xem món
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
