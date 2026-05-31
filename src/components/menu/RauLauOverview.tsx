import Link from "next/link";
import Image from "next/image";
import { images } from "@/lib/images";

const hotpotPreview = [
  {
    name: "Lẩu Thái Chua Cay",
    price: "350k",
    description:
      "Nước lẩu chua cay đậm vị Thái với sả, lá chanh, ăn kèm tôm mực và rau tươi.",
    image: images.menuOverviewHotpotThai,
  },
  {
    name: "Lẩu Nấm Thảo Mộc",
    price: "320k",
    description:
      "Nước dùng hầm xương thanh ngọt cùng sáu loại nấm tươi và thảo mộc thiên nhiên.",
    image: images.menuOverviewHotpotMushroom,
  },
  {
    name: "Lẩu Hải Sản Mộc",
    price: "420k",
    description:
      "Lẩu hải sản tươi sống đánh bắt trong ngày, nước dùng đậm đà chuẩn vị biển.",
    image: images.menuOverviewHotpotSeafood,
  },
];

const vegPreview = [
  { name: "Bắp Mỹ Mỡ Hành", price: "45k", image: images.menuOverviewVegCorn },
  { name: "Nấm Kim Châm", price: "65k", image: images.menuOverviewVegMushroom },
  { name: "Khoai Lang Mật", price: "40k", image: images.menuOverviewVegSweetPotato },
  { name: "Rau Củ Thập Cẩm", price: "95k", image: images.menuOverviewVegMixedGrill },
];

export default function RauLauOverview() {
  return (
    <section
      id="rau"
      aria-label="Rau củ và lẩu nóng Mộc Nướng"
      className="py-[var(--spacing-section)] px-5 md:px-16 max-w-[1440px] mx-auto scroll-mt-40"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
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

      {/* Hotpot preview cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {hotpotPreview.map((item) => (
          <article
            key={item.name}
            className="group bg-surface border border-primary/5 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
          >
            <figure className="relative aspect-[4/3] overflow-hidden">
              <Image
                alt={`${item.name} — ${item.description}`}
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                src={item.image}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </figure>
            <div className="p-6 md:p-8">
              <div className="flex justify-between items-center mb-2 gap-2">
                <h3 className="text-xl font-bold text-primary">{item.name}</h3>
                <strong className="text-accent-rust font-bold shrink-0">
                  {item.price}
                </strong>
              </div>
              <p className="text-secondary text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Grilled veg strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8">
        {vegPreview.map((item) => (
          <article key={item.name} className="group">
            <figure className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-3">
              <Image
                alt={`${item.name} nướng than hoa tại Mộc Nướng`}
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                src={item.image}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </figure>
            <div className="flex justify-between items-center gap-2">
              <h3 className="text-sm font-bold text-primary">{item.name}</h3>
              <strong className="text-accent-rust text-sm font-bold shrink-0">
                {item.price}
              </strong>
            </div>
          </article>
        ))}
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
