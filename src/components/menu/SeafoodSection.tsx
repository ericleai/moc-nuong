import Image from "next/image";
import { images } from "@/lib/images";

const seafoodItems = [
  {
    name: "Ốc Hương Muối Thảo Mộc",
    price: "269k",
    description:
      "Ốc hương rang muối thảo mộc, sả ớt và rau răm, thơm giòn đúng vị quán nướng Việt.",
    image: images.seafoodSnails,
  },
  {
    name: "Tôm Sú Sốt Me",
    price: "249k",
    description:
      "Tôm sú áp chảo sốt me chua ngọt, áo tỏi ớt và hành thơm, ăn kèm muối ớt xanh.",
    image: images.shrimpTamarind,
  },
  {
    name: "Cá Dưa Chua Tứ Xuyên",
    price: "469k",
    description:
      "Cá nguyên con nấu dưa chua, cà chua, thì là và ớt, nước dùng nóng hổi chua cay.",
    image: images.fishPickledMustard,
  },
  {
    name: "Mực Hấp Sốt Thái",
    price: "285k",
    description:
      "Mực tươi hấp gừng sả, rưới sốt Thái chanh ớt, giữ vị ngọt giòn tự nhiên.",
    image: images.squidThaiSteam,
  },
  {
    name: "Lẩu Cua Nghêu Hải Sản",
    price: "599k",
    description:
      "Nồi lẩu cua, nghêu, tôm và rau xanh trong nước dùng chua cay kiểu Thái đậm vị biển.",
    image: images.crabClamHotpot,
  },
  {
    name: "Bạch Tuộc Nướng Cay",
    price: "185k",
    description:
      "Bạch tuộc tẩm sa tế nướng xém cạnh, giòn sần sật, dành cho bàn vẫn muốn chút lửa than.",
    image: images.octopus,
  },
];

export default function SeafoodSection() {
  return (
    <section
      id="hai-san"
      aria-label="Hải sản và món nóng Mộc Nướng"
      className="bg-primary text-white overflow-hidden scroll-mt-40"
    >
      {/* Immersive Seafood Hero */}
      <div className="relative h-[60vh] md:h-[80vh] w-full flex items-center overflow-hidden">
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
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 tracking-tight">
              Tinh Hoa <br />
              Biển Khơi & Lửa
            </h1>
            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-10 border-l-4 border-accent-rust pl-6">
              Trải nghiệm sự giao thoa mãnh liệt giữa độ tươi rói của đại
              dương, nồi lẩu nóng hổi và sức nóng rực rỡ từ than Binchotan thượng hạng.
            </p>
          </div>
        </div>
      </div>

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
            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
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
              <h2 className="text-3xl md:text-4xl font-bold mb-8 leading-tight">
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

        {/* Seafood Grid */}
        <section aria-label="Thực đơn hải sản chi tiết">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <h2 className="text-2xl md:text-3xl font-bold">
              Thực Đơn Hải Sản Đa Vị
            </h2>
            <span className="text-white/30 text-[10px] font-bold uppercase tracking-[0.3em]">
              Scroll to explore
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {seafoodItems.map((item) => (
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
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </figure>
                <div className="p-6 md:p-8">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-bold">{item.name}</h3>
                    <strong className="text-accent-rust font-bold">
                      {item.price}
                    </strong>
                  </div>
                  <p className="text-white/50 text-sm mb-5">
                    {item.description}
                  </p>
                  <button className="text-accent-rust text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
                    Thêm ngay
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
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </button>
                </div>
              </article>
            ))}

            {/* CTA Card */}
            <div className="group flex flex-col justify-center items-center p-10 border-2 border-dashed border-white/10 rounded-3xl hover:border-accent-rust/50 transition-all cursor-pointer">
              <svg
                className="w-12 h-12 text-accent-rust mb-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
              </svg>
              <h3 className="text-lg font-bold mb-3 text-center">
                Xem Toàn Bộ Thực Đơn
              </h3>
              <p className="text-white/40 text-sm text-center mb-6">
                Khám phá hàng chục món hải sản và đồ nướng khác từ Mộc.
              </p>
              <button className="bg-white/10 px-8 py-3 rounded-full text-sm font-semibold hover:bg-white hover:text-primary transition-all">
                Xem Menu Đầy Đủ
              </button>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
