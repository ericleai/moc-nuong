import Link from "next/link";
import Image from "next/image";
import { images } from "@/lib/images";

const seafoodPreview = [
  {
    name: "Tôm Sú Than Hoa",
    price: "220k",
    description:
      "Tôm sú size lớn, nướng muối ớt hoặc bơ tỏi, vỏ giòn rụm thịt ngọt lịm.",
    image: images.menuOverviewShrimpGrill,
  },
  {
    name: "Bạch Tuộc Nướng Cay",
    price: "185k",
    description:
      "Bạch tuộc đại dương, tẩm ướp sa tế đặc biệt nướng xém cạnh, giòn sần sật.",
    image: images.menuOverviewOctopus,
  },
  {
    name: "Hàu Phô Mai",
    price: "45k/con",
    description:
      "Hàu sữa tươi rói, phủ lớp phô mai Mozzarella Pháp béo ngậy tan chảy.",
    image: images.menuOverviewOyster,
  },
];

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

        {/* Curated grid preview */}
        <section aria-label="Món hải sản nướng tiêu biểu">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <h3 className="text-2xl md:text-3xl font-bold">
              Thực Đơn Hải Sản Nướng
            </h3>
            <span className="text-white/30 text-[10px] font-bold uppercase tracking-[0.3em]">
              Tuyển chọn tiêu biểu
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {seafoodPreview.map((item) => (
              <article
                key={item.name}
                className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 transition-all"
              >
                <figure className="relative aspect-video overflow-hidden">
                  <Image
                    alt={`${item.name} — ${item.description}`}
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    src={item.image}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </figure>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-2 gap-2">
                    <h4 className="text-lg font-bold">{item.name}</h4>
                    <strong className="text-accent-rust font-bold shrink-0">
                      {item.price}
                    </strong>
                  </div>
                  <p className="text-white/50 text-sm line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}

            {/* CTA Card → detail subpage */}
            <Link
              href="/menu/hai-san"
              className="group flex flex-col justify-center items-center p-10 border-2 border-dashed border-white/10 rounded-3xl hover:border-accent-rust/50 transition-all text-center"
            >
              <svg
                className="w-12 h-12 text-accent-rust mb-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
              </svg>
              <h4 className="text-lg font-bold mb-3">Xem Toàn Bộ Thực Đơn</h4>
              <p className="text-white/40 text-sm mb-6">
                Khám phá hàng chục món hải sản và đồ nướng khác từ Mộc.
              </p>
              <span className="bg-white/10 px-8 py-3 rounded-full text-sm font-semibold group-hover:bg-white group-hover:text-primary transition-all">
                Xem Menu Đầy Đủ
              </span>
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
}
