import Image from "next/image";
import { images } from "@/lib/images";

const heoGaMenuItems = [
  {
    name: "Sườn Heo Mật Ong",
    price: "295k",
    image: images.porkRibsHoney,
    description:
      "Nướng tảng đậm đà, vị ngọt từ mật ong hoa rừng quyện cùng khói than Binchotan.",
  },
  {
    name: "Ba Chỉ Cháy Cạnh",
    price: "185k",
    image: images.porkBellyCrispy,
    description:
      "Giòn rụm bên ngoài, mềm béo bên trong, tẩm ướp muối ớt cay nồng kích thích.",
  },
  {
    name: "Má Heo Nướng Chao",
    price: "195k",
    image: images.porkCheek,
    description:
      "Vị chao truyền thống, thớ thịt má giòn sần sật đặc trưng không nơi nào có.",
  },
  {
    name: "Gà Nướng Muối Ớt",
    price: "350k",
    image: images.chickenSaltChili,
    description:
      "Gà ta thả vườn, da giòn sém cạnh, thịt ngọt lịm thơm nồng vị ớt hiểm.",
  },
  {
    name: "Gà Nướng Mắm Nhĩ",
    price: "360k",
    image: images.chickenFishSauce,
    description:
      "Đậm đà hương vị nước mắm truyền thống, lớp da óng ánh hấp dẫn.",
  },
];

export default function HeoGaSection() {
  return (
    <>
      <section
        id="heo-ga"
        aria-label="Heo và gà nướng than hoa Mộc Nướng"
        className="bg-primary text-white overflow-hidden scroll-mt-40"
      >
        {/* Cinematic Hero */}
        <header className="relative h-[70vh] md:h-[85vh] w-full flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              alt="Tuyển tập heo và gà nướng than hoa thơm lừng trên bếp lửa hồng tại Mộc Nướng"
              className="object-cover object-center"
              src={images.heoGaHero}
              fill
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
          </div>
          <div className="relative z-10 px-5 md:px-16 max-w-[1440px] mx-auto w-full">
            <div className="max-w-2xl">
              <span className="inline-block py-1.5 px-4 mb-6 border border-accent-rust/30 bg-accent-rust/10 backdrop-blur-sm rounded-full text-accent-rust text-[10px] font-bold uppercase tracking-[0.25em]">
                Artisan Collection
              </span>
              <h1 className="text-[48px] md:text-[64px] font-bold leading-[1.05] tracking-tight mb-6 drop-shadow-sm">
                Tuyển Tập <br />
                Heo &amp; Gà Than Hoa
              </h1>
              <p className="text-white/85 text-base md:text-lg leading-relaxed mb-10 max-w-xl border-l-4 border-accent-rust pl-6">
                Nơi hương vị mộc mạc của làng quê hội ngộ cùng nghệ thuật nướng
                than hoa tinh tế. Từng dẻ sườn, miếng thịt gà được tẩm ướp kỳ
                công, nướng chậm trên than hồng để giữ trọn vị ngọt bản địa nồng
                nàn khói bếp.
              </p>
              <a
                href="#thuc-don-heo-ga"
                className="inline-flex items-center gap-2 bg-accent-rust text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-white hover:text-primary transition-all shadow-xl shadow-black/20"
              >
                Khám Phá Menu Heo &amp; Gà
              </a>
            </div>
          </div>
        </header>

        <div className="max-w-[1440px] mx-auto px-5 md:px-16 py-[var(--spacing-section)] space-y-24 md:space-y-32">
          {/* Đại Tiệc Heo & Gà — Featured Banner */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <figure className="relative group aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  alt="Đại Tiệc Heo & Gà — mâm tiệc sườn heo mật ong, ba chỉ cháy cạnh và gà nướng quây quần bên bếp than tại Mộc Nướng"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  src={images.heoGaParty}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <figcaption className="absolute top-6 left-6 bg-accent-rust text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  Đặc Sản Nhà Mộc
                </figcaption>
              </figure>
            </div>
            <div className="lg:col-span-5">
              <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.2em] block mb-4">
                Featured Selection
              </span>
              <h2 className="text-3xl md:text-[40px] font-bold mb-6 leading-tight">
                Đại Tiệc Heo &amp; Gà
              </h2>
              <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed">
                Một hành trình ẩm thực phong phú với sườn heo mật ong nướng tảng,
                cánh gà giòn rụm và ba chỉ cháy cạnh thơm nức. Sự kết hợp hoàn
                hảo giữa kỹ thuật nướng Artisan và những gia vị đặc trưng từ đại
                ngàn.
              </p>
              <strong className="text-accent-rust text-3xl font-bold">
                1.250.000đ
              </strong>
            </div>
          </article>

          {/* Nghệ Thuật Tẩm Ướp & Nhậu — Storytelling */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.2em] block mb-4">
                The Social Spirit
              </span>
              <h2 className="text-3xl md:text-[40px] font-bold mb-6 leading-tight">
                Nghệ Thuật <br />
                Tẩm Ướp &amp; Nhậu
              </h2>
              <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed">
                Văn hóa &apos;Nhậu&apos; tại Mộc không chỉ là ăn uống, mà là sự
                kết nối. Những tháp bia mát lạnh, tiếng cười nói bên bàn tiệc rực
                lửa hồng tạo nên một không gian ẩm thực sống động và gần gũi
                nhất.
              </p>
              <blockquote className="bg-white/5 p-8 rounded-3xl border border-white/10">
                <p className="italic text-white/80 leading-relaxed">
                  &ldquo;Bên bếp than hồng, mọi khoảng cách đều được xóa bỏ. Đó
                  chính là tinh thần Mộc, nơi tình thân được sưởi ấm qua từng món
                  nướng.&rdquo;
                </p>
              </blockquote>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <figure className="relative group aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  alt="Nhóm bạn quây quần bên bàn nướng than hoa, nâng ly bia trong không gian ấm cúng tại Mộc Nướng"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  src={images.heoGaSocial}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
              </figure>
            </div>
          </article>

          {/* Thực Đơn Heo & Gà Artisan — Grid */}
          <section
            id="thuc-don-heo-ga"
            aria-label="Thực đơn heo và gà Artisan"
            className="scroll-mt-40"
          >
            <div className="flex items-center justify-between mb-12 md:mb-16 gap-4">
              <h2 className="text-3xl md:text-[40px] font-bold leading-tight">
                Thực Đơn Heo &amp; Gà Artisan
              </h2>
              <div className="hidden md:flex gap-4">
                <div className="h-px w-40 bg-white/10 self-center" />
                <span className="text-white/40 text-xs uppercase tracking-widest">
                  Tuyển chọn tinh hoa
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {heoGaMenuItems.map((item) => (
                <article
                  key={item.name}
                  className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 transition-all"
                >
                  <figure className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      alt={`${item.name} nướng than hoa tại Mộc Nướng`}
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      src={item.image}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </figure>
                  <div className="p-5 md:p-6">
                    <div className="flex justify-between items-center mb-2 gap-3">
                      <h3 className="text-lg md:text-xl font-bold">
                        {item.name}
                      </h3>
                      <strong className="text-accent-rust font-bold shrink-0">
                        {item.price}
                      </strong>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed">
                      {item.description}
                    </p>
                    <a
                      href="#booking-menu"
                      className="mt-5 inline-flex rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-primary transition-colors hover:bg-accent-rust hover:text-white"
                    >
                      Đặt món
                    </a>
                  </div>
                </article>
              ))}

              {/* CTA Card */}
              <article className="group flex flex-col justify-center items-center p-10 md:p-12 border-2 border-dashed border-white/10 rounded-3xl hover:border-accent-rust/50 transition-all">
                <h3 className="text-lg md:text-xl font-bold mb-4 text-center">
                  Xem Đầy Đủ Thực Đơn
                </h3>
                <p className="text-white/40 text-sm text-center mb-8">
                  Khám phá Cánh Gà Than Hoa, Sườn Cay Hàn Quốc và nhiều món nướng
                  đặc sắc khác.
                </p>
                <a
                  href="#booking-menu"
                  className="bg-white/10 px-8 py-3 rounded-full text-sm font-semibold hover:bg-white hover:text-primary transition-all"
                >
                  Đặt Bàn Thưởng Thức
                </a>
              </article>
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
                  alt="Heo và gà nướng trực tiếp trên bếp than hoa tạo lớp cháy cạnh thơm khói tại Mộc Nướng"
                  className="object-cover"
                  src={images.heoGaCharcoalClose}
                  fill
                  sizes="(max-width: 1024px) 60vw, 30vw"
                />
              </figure>
              <div className="col-span-5 pt-12 space-y-4">
                <figure className="relative aspect-square rounded-3xl overflow-hidden shadow-xl">
                  <Image
                    alt="Khay sườn heo, ba chỉ, má heo và gà tẩm ướp sẵn sàng nướng than hoa tại Mộc Nướng"
                    className="object-cover"
                    src={images.heoGaMarinatedTrays}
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
