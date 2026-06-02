import Image from "next/image";
import { images } from "@/lib/images";
import DishCarousel from "@/components/menu/DishCarousel";
import MenuNav from "@/components/menu/MenuNav";
import { heoGaDishes } from "@/lib/menuData";

export default function HeoGaSection() {
  return (
    <>
      <section
        id="heo-ga"
        aria-label="Heo và gà nướng than hoa Mộc Nướng"
        className="bg-primary text-white scroll-mt-40"
      >
        {/* Cinematic Hero */}
        <header className="relative h-[60vh] md:h-[68vh] w-full flex items-center overflow-hidden">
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
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-6 drop-shadow-sm">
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

        <MenuNav />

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
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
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
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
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

          {/* Thực Đơn Heo & Gà Artisan — slider đầy đủ */}
          <DishCarousel
            id="thuc-don-heo-ga"
            eyebrow="Tuyển chọn tinh hoa"
            title="Thực Đơn Heo & Gà Artisan"
            items={heoGaDishes}
            rows={2}
            theme="dark"
          />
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
              <h2 className="text-primary text-3xl md:text-4xl lg:text-5xl leading-[1.1] mb-8 font-bold tracking-tight">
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
