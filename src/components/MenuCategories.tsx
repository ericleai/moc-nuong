import Link from "next/link";
import Image from "next/image";
import { images } from "@/lib/images";

const categories = [
  {
    name: "Bò Thượng Hạng",
    description: "Wagyu vân mỡ, sườn bò Mỹ, ba chỉ bò nướng than hoa cháy cạnh.",
    href: "/menu/bo-thuong-hang",
    image: images.beefRibs,
  },
  {
    name: "Heo & Gà",
    description: "Sườn heo mật ong, ba chỉ cháy cạnh và gà nướng muối ớt.",
    href: "/menu/heo-ga",
    image: images.heoGaParty,
  },
  {
    name: "Hải Sản Biển Khơi",
    description: "Tôm sú, bạch tuộc, hàu phô mai và lẩu hải sản tươi sống.",
    href: "/menu/hai-san",
    image: images.seafoodPlatter,
  },
  {
    name: "Rau & Lẩu",
    description: "Lẩu nóng đậm đà cùng rau rừng tươi mát cân bằng vị giác.",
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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.2em] block mb-3">
            Thực Đơn
          </span>
          <h2 className="text-3xl md:text-[40px] font-bold text-primary leading-tight tracking-tight">
            Khám Phá Thực Đơn
          </h2>
        </div>
        <p className="max-w-sm text-secondary text-base border-l-2 border-accent-rust/20 pl-6">
          Bốn nhóm món chủ đạo, từ bò Wagyu thượng hạng đến lẩu nóng và rau
          rừng — tất cả trên ngọn lửa than hoa.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <article
            key={cat.name}
            className="group relative rounded-2xl overflow-hidden border border-outline-variant/30 bg-white shadow-sm hover:shadow-xl transition-all"
          >
            <Link href={cat.href} className="block">
              <figure className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={cat.image}
                  alt={`${cat.name} nướng than hoa tại Mộc Nướng`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </figure>
              <div className="p-5">
                <h3 className="text-lg font-bold text-primary mb-2 leading-tight">
                  {cat.name}
                </h3>
                <p className="text-secondary text-sm leading-relaxed mb-4 line-clamp-2">
                  {cat.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-accent-rust text-xs font-bold uppercase tracking-widest group-hover:gap-3 transition-all">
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
