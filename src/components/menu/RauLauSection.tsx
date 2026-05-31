import Image from "next/image";
import { images } from "@/lib/images";
import HotpotCarousel from "@/components/menu/HotpotCarousel";

type SideDish = {
  name: string;
  price: string;
  description: string;
  image?: string;
  icon?: string;
};

const sideDishes: SideDish[] = [
  {
    name: "Rau Muống Xào Tỏi",
    price: "49k",
    description: "Rau muống xanh giòn, xào lửa lớn với tỏi phi và vài lát ớt thơm nồng.",
    image: images.vegStirFriedGreens,
  },
  {
    name: "Rau Ngót Lào Xào Tỏi",
    price: "75k",
    description:
      "Rau ngót Lào non, xào nhanh để giữ độ xanh, thêm tỏi giòn và vị ngọt mộc.",
    image: images.vegStirFriedGreens,
  },
  {
    name: "Củ Quả Luộc Kho Quẹt",
    price: "99k",
    description: "Đậu bắp, cà rốt, bắp cải và rau củ theo mùa chấm kho quẹt cay mặn.",
    image: images.vegBoiledKhoQuet,
  },
  {
    name: "Măng Trúc Xào Ba Chỉ",
    price: "159k",
    description: "Măng trúc giòn xào cùng ba chỉ cháy cạnh, hành lá, tiêu đen và ớt tươi.",
    image: images.vegBambooPork,
  },
  {
    name: "Đậu Bắp Xào Trứng Non",
    price: "165k",
    description: "Đậu bắp xanh xào trứng non sốt XO, vị béo nhẹ và giòn ngọt dễ ăn.",
    image: images.vegOkra,
  },
  {
    name: "Nấm & Rau Nhúng Lẩu",
    price: "95k",
    description: "Nấm kim châm, nấm rừng, cải thảo, rau thơm và đậu hũ cho mọi nồi lẩu.",
    image: images.marketFresh,
  },
];

function SideIcon({ name }: { name: string }) {
  const common = {
    className: "w-7 h-7",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
  } as const;
  if (name === "bowl") {
    return (
      <svg {...common}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 11h18M4 11a8 8 0 0016 0M9 7c0-1.5 1-2.5 1.5-3M13 7c0-1.5 1-2.5 1.5-3"
        />
      </svg>
    );
  }
  if (name === "sprout") {
    return (
      <svg {...common}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21v-7m0 0c0-2.5-2-4.5-5-4.5 0 3 2 4.5 5 4.5zm0 0c0-3 2.5-5.5 6-5.5 0 3.5-2.5 5.5-6 5.5z"
        />
      </svg>
    );
  }
  // leaf
  return (
    <svg {...common}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 19c0-8 5-13 14-14 1 9-4 15-12 14m-2 0c2-5 5-8 9-10"
      />
    </svg>
  );
}

export default function RauLauSection() {
  return (
    <>
      <section
        id="rau-lau"
        aria-label="Rau xanh và lẩu nóng Mộc Nướng"
        className="bg-primary text-white overflow-hidden scroll-mt-40"
      >
        {/* Cinematic Hero */}
        <header className="relative h-[70vh] md:h-[80vh] w-full flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              alt="Nồi lẩu xương than hoa nóng hổi cùng mâm rau rừng tươi xanh bốc khói tại Mộc Nướng"
              className="object-cover object-center"
              src={images.rauLauHero}
              fill
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
          </div>
          <div className="relative z-10 px-5 md:px-16 max-w-[1440px] mx-auto w-full">
            <div className="max-w-2xl">
              <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
                Thanh Tao &amp; Cân Bằng
              </span>
              <h1 className="text-[44px] md:text-[64px] font-bold leading-[1.05] tracking-tight mb-6 drop-shadow-sm">
                Sự Giao Thoa <br />
                Vị Ngọt &amp; Tươi Mát
              </h1>
              <p className="text-white/85 text-base md:text-lg leading-relaxed max-w-lg border-l-4 border-accent-rust pl-6">
                Sự kết hợp tinh tế giữa vị ngọt thanh của nước dùng ninh từ than
                hoa và sự tươi mát của các loại rau rừng bản địa — nốt trầm thư
                thái cho bữa tiệc nướng.
              </p>
            </div>
          </div>
        </header>

        <div className="max-w-[1440px] mx-auto px-5 md:px-16 py-[var(--spacing-section)] space-y-24 md:space-y-32">
          {/* Tinh Hoa Rau Xanh & Nồi Lẩu — Hotpot collection (carousel) */}
          <HotpotCarousel />

          {/* Rau, Nấm & Món Ăn Kèm — Side dishes grid */}
          <section
            aria-label="Rau, nấm và món ăn kèm"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
          >
            {/* Featured category */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-40">
                <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.2em] block mb-4">
                  Market Fresh
                </span>
                <h2 className="text-3xl md:text-[40px] font-bold mb-8 leading-tight">
                  Rau, Nấm &amp; <br />
                  Món Ăn Kèm
                </h2>
                <figure className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                  <Image
                    alt="Mâm rau rừng, nấm tươi và rau củ theo mùa được tuyển chọn cho bàn lẩu tại Mộc Nướng"
                    className="object-cover"
                    src={images.marketFresh}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </figure>
                <p className="mt-8 text-white/60 text-base md:text-lg leading-relaxed">
                  Từng ngọn rau rừng được hái sương sớm, từng tai nấm được tuyển
                  chọn kỹ lưỡng để đảm bảo độ tươi giòn và ngọt vị nhất cho bàn
                  tiệc của bạn.
                </p>
              </div>
            </div>

            {/* Items */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {sideDishes.map((item) => (
                <article
                  key={item.name}
                  className="bg-white/5 p-6 rounded-3xl border border-white/5 hover:border-accent-rust/30 transition-all group"
                >
                  {item.image ? (
                    <figure className="relative rounded-2xl overflow-hidden mb-6 aspect-video">
                      <Image
                        alt={`${item.name} — ${item.description}`}
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        src={item.image}
                        fill
                        sizes="(max-width: 768px) 100vw, 30vw"
                      />
                    </figure>
                  ) : (
                    <div className="w-16 h-16 bg-accent-rust/10 text-accent-rust rounded-2xl flex items-center justify-center mb-6">
                      <SideIcon name={item.icon ?? "leaf"} />
                    </div>
                  )}
                  <h3 className="text-lg md:text-xl font-bold mb-2">
                    {item.name}
                  </h3>
                  <p className="text-white/50 text-sm mb-4 leading-relaxed">
                    {item.description}
                  </p>
                  <strong className="text-accent-rust font-bold">
                    {item.price}
                  </strong>
                </article>
              ))}
            </div>
          </section>

          {/* Nghệ Thuật Cân Bằng Vị Giác — Storytelling */}
          <section
            aria-label="Nghệ thuật cân bằng vị giác của Mộc Nướng"
            className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-20"
          >
            <div>
              <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
                Balancing the Palate
              </span>
              <h2 className="text-3xl md:text-[40px] font-bold mb-8 leading-tight">
                Nghệ Thuật Cân Bằng Vị Giác
              </h2>
              <div className="space-y-5 text-white/70 text-base md:text-lg max-w-lg leading-relaxed">
                <p>
                  Sau những món nướng nồng nàn từ than hoa, hãy để vị giác được
                  cân bằng bởi những nguyên liệu thanh khiết từ thiên nhiên. Tại
                  Mộc, chúng tôi tin rằng sự hài hòa là chìa khóa của một bữa ăn
                  hoàn mỹ.
                </p>
                <p>
                  Nước lẩu của chúng tôi không sử dụng gia vị công nghiệp, mà
                  được chắt lọc từ vị ngọt tự nhiên của xương, củ quả và thảo
                  mộc. Khi kết hợp cùng rau rừng tươi rói, nó tạo nên một nốt
                  trầm thư thái, giúp thực khách thưởng thức bữa tiệc trọn vẹn
                  hơn.
                </p>
              </div>
              <a
                href="#booking-menu"
                className="inline-flex items-center mt-10 bg-accent-rust text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-white hover:text-primary transition-all shadow-xl shadow-accent-rust/20"
              >
                Đặt Bàn Thưởng Thức
              </a>
            </div>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 bg-accent-rust/10 blur-3xl rounded-full"
              />
              <figure className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <Image
                  alt="Mâm rau nấm tươi mát cân bằng cùng nồi lẩu nóng trong bữa tiệc tại Mộc Nướng"
                  className="object-cover"
                  src={images.hotpotFishCake}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </figure>
            </div>
          </section>
        </div>
      </section>

      {/* Nghệ Thuật Từ Than Hoa & Lửa Ấm — Experience (light) */}
      <section
        aria-label="Nghệ thuật than hoa và lửa của Mộc Nướng"
        className="bg-surface overflow-hidden py-[var(--spacing-section)]"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-20">
            <div className="grid grid-cols-12 gap-4 items-start">
              <figure className="relative col-span-7 aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  alt="Than hoa tự nhiên cháy âm ỉ tạo nên hương vị đặc trưng cho nồi lẩu tại Mộc Nướng"
                  className="object-cover"
                  src={images.charcoalGrill}
                  fill
                  sizes="(max-width: 1024px) 60vw, 30vw"
                />
              </figure>
              <div className="col-span-5 pt-12 space-y-4">
                <figure className="relative aspect-square rounded-3xl overflow-hidden shadow-xl">
                  <Image
                    alt="Cận cảnh ngọn lửa than hồng rực đỏ trên bếp ninh nước lẩu của Mộc Nướng"
                    className="object-cover"
                    src={images.charcoalDetail}
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                  />
                </figure>
                <blockquote className="bg-primary p-6 rounded-3xl text-white">
                  <span
                    aria-hidden="true"
                    className="text-accent-rust text-4xl font-serif italic leading-none"
                  >
                    &ldquo;
                  </span>
                  <p className="text-sm italic leading-relaxed text-white/80">
                    Than củi tự nhiên từ rừng thưa là linh hồn tạo nên hương vị
                    đặc trưng không thể nhầm lẫn của Mộc.
                  </p>
                </blockquote>
              </div>
            </div>
            <div>
              <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
                The Artisan Spirit
              </span>
              <h2 className="text-primary text-3xl md:text-[40px] leading-[1.1] mb-8 font-bold tracking-tight">
                Nghệ Thuật Từ <br />
                Than Hoa &amp; Lửa Ấm
              </h2>
              <div className="space-y-5 text-secondary text-base md:text-lg max-w-lg leading-relaxed">
                <p>
                  Món nướng tại Mộc không đơn thuần là việc làm chín nguyên
                  liệu. Đó là sự giao thoa giữa thời gian, nhiệt độ và cảm xúc
                  của người đầu bếp đứng bên bếp lửa.
                </p>
                <p>
                  Chúng tôi chỉ sử dụng than hoa tự nhiên được chọn lọc kỹ
                  lưỡng, cháy âm ỉ không tạo khói hắc, giúp giữ trọn vẹn vị ngọt
                  nguyên bản đồng thời tạo nên lớp vỏ ngoài vàng rụm, nồng nàn vị
                  khói.
                </p>
              </div>
              <a
                href="#booking-menu"
                className="inline-flex items-center mt-10 bg-primary text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-accent-rust transition-all shadow-xl shadow-primary/10"
              >
                Tìm Hiểu Quy Trình
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
