import Image from "next/image";
import { images } from "@/lib/images";
import BeefCarousel from "@/components/menu/BeefCarousel";
import BeefSubNav from "@/components/menu/BeefSubNav";

const beefGridItems = [
  {
    name: "Bò Cuộn Kim Châm",
    price: "185k",
    image: images.beefCuonKimCham,
  },
  {
    name: "Ba Chỉ Bò Mỹ",
    price: "245k",
    image: images.beefBellyPlain,
  },
  {
    name: "Lưỡi Bò Muối Tiêu",
    price: "195k",
    image: images.beefTongue,
  },
  {
    name: "Bò Tảng Tiêu Đen",
    price: "365k",
    image: images.beefCubesPepper,
  },
  {
    name: "Gầu Bò Sa Tế",
    price: "225k",
    image: images.beefBelly,
  },
  {
    name: "Lõi Vai Bò Úc",
    price: "320k",
    image: images.beefOysterBlade,
  },
  {
    name: "Bò Lá Lốt",
    price: "165k",
    image: images.beefLaLot,
  },
  {
    name: "Diềm Thăn Bò",
    price: "295k",
    image: images.beefSkirtSteak,
  },
  {
    name: "Thăn Ngoại Nướng Mộc",
    price: "320k",
    image: images.beefShoulder,
  },
  {
    name: "Mông Bò Muối Tiêu",
    price: "335k",
    image: images.beefPicanha,
  },
];

export default function BeefSection() {
  return (
    <section
      id="bo"
      aria-label="Bò nướng thượng hạng Mộc Nướng"
      className="bg-primary text-white overflow-hidden scroll-mt-40"
    >
      {/* Immersive Beef Hero */}
      <header className="relative h-[70vh] md:h-[85vh] w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            alt="Bò nướng than hoa với ngọn lửa rực rỡ trên bếp nướng tại Mộc Nướng"
            className="object-cover object-center"
            src={images.beefHero}
            fill
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
        </div>
        <div className="relative z-10 px-5 md:px-16 max-w-[1440px] mx-auto w-full">
          <div className="max-w-3xl">
            <span className="inline-block py-1.5 px-4 mb-6 border border-accent-rust/30 bg-accent-rust/10 backdrop-blur-sm rounded-full text-accent-rust text-[10px] font-bold uppercase tracking-[0.25em]">
              Artisan Beef Experience
            </span>
            <h1 className="text-[52px] md:text-[64px] font-bold leading-[1.05] tracking-tight mb-6 drop-shadow-sm">
              Premium Beef Selection
            </h1>
            <p className="text-white/85 text-base md:text-lg leading-relaxed mb-10 max-w-xl">
              Nơi ngọn lửa than hồng đánh thức hương vị nguyên bản từ những
              phần thịt bò thượng hạng nhất, được nghệ thuật Artisan chế tác
              tinh tế.
            </p>
            <a
              href="#signature-beef"
              className="inline-flex items-center gap-2 bg-accent-rust text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-white hover:text-primary transition-all shadow-xl shadow-black/20"
            >
              Khám Phá Menu
            </a>
          </div>
        </div>
      </header>

      {/* Sticky in-page section nav */}
      <BeefSubNav />

      <div className="max-w-[1440px] mx-auto px-5 md:px-16 pt-12 md:pt-16 pb-[var(--spacing-section)] space-y-20 md:space-y-24">
        {/* Đại Tiệc Bò Than Hoa — Featured Banner */}
        <article className="relative group rounded-[40px] overflow-hidden shadow-2xl aspect-[3/2] md:aspect-[25/9]">
          <Image
            alt="Đại Tiệc Bò Than Hoa — bàn tiệc bò nướng thượng hạng quây quần bên bếp than hoa tại Mộc Nướng"
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            src={images.beefParty}
            fill
            sizes="(max-width: 1440px) 100vw, 1440px"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/40 to-transparent flex items-center p-8 md:p-20">
            <div className="max-w-md">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
                Đại Tiệc Bò Than Hoa
              </h2>
              <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed">
                Trải nghiệm sự phong phú và phong vị đa dạng trong bàn tiệc bò
                nướng đặc sắc nhất tại Mộc. Thăn bò, sườn bò, Wagyu cùng các
                loại rau nướng phục vụ cho 4-6 người.
              </p>
              <strong className="text-accent-rust text-3xl font-bold">
                1.850k
              </strong>
            </div>
          </div>
        </article>

        {/* Thực Đơn Bò Thượng Hạng — Signature carousel */}
        <BeefCarousel />

        {/* Premium Beef Grid */}
        <section aria-label="Bộ sưu tập bò nướng">
          <div className="mb-10">
            <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
              The Collection
            </span>
            <h2 className="text-3xl md:text-[40px] font-bold leading-tight">
              Premium Beef Grid
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {beefGridItems.map((item) => (
              <article
                key={item.name}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] md:aspect-[5/6] bg-white/5"
              >
                <Image
                  alt={`${item.name} nướng than hoa tại Mộc Nướng`}
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  src={item.image}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent p-4 md:p-5 flex flex-col justify-end">
                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-sm md:text-base font-bold leading-tight mb-1">
                        {item.name}
                      </h3>
                      <strong className="text-accent-rust text-sm font-bold">
                        {item.price}
                      </strong>
                    </div>
                    <a
                      href="#booking-menu"
                      className="shrink-0 rounded-full bg-white px-3 py-2 text-[11px] font-bold uppercase tracking-wide text-primary transition-colors hover:bg-accent-rust hover:text-white"
                    >
                      Đặt món
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Combo Bò & Bia */}
        <article className="relative group rounded-[40px] overflow-hidden shadow-2xl aspect-[16/9] md:aspect-[21/7]">
          <Image
            alt="Combo Bò và Bia — thịt bò nướng thượng hạng kết hợp bia craft mát lạnh tại Mộc Nướng"
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            src={images.comboBeerBBQ}
            fill
            sizes="(max-width: 1440px) 100vw, 1440px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex flex-col justify-end p-8 md:p-16">
            <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
              <div className="max-w-md">
                <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-2">
                  Social Dining
                </span>
                <h2 className="text-2xl md:text-4xl font-bold mb-3 leading-tight">
                  Combo Bò &amp; Bia
                </h2>
                <p className="text-white/70 text-sm md:text-base leading-relaxed">
                  Sự kết hợp hoàn hảo giữa thịt bò cao cấp và các loại bia craft
                  mát lạnh cho cuộc vui bất tận.
                </p>
              </div>
              <strong className="text-accent-rust text-4xl md:text-5xl font-bold shrink-0">
                950k
              </strong>
            </div>
          </div>
        </article>

        {/* Art of Fire — Experience / Philosophy */}
        <section
          id="art-of-fire"
          aria-label="Nghệ thuật than hoa và lửa của Mộc Nướng"
          className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16 scroll-mt-48"
        >
          <div className="grid grid-cols-2 gap-4">
            <figure className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                alt="Mông bò muối tiêu nướng than hoa với lớp mỡ viền thơm béo tại Mộc Nướng"
                className="object-cover"
                src={images.beefPicanha}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </figure>
            <figure className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl mt-10">
              <Image
                alt="Bò tảng tiêu đen nướng cháy cạnh trên bếp than hoa tại Mộc Nướng"
                className="object-cover"
                src={images.beefCubesPepper}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </figure>
          </div>
          <div>
            <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
              The Art of Fire
            </span>
            <h2 className="text-3xl md:text-[40px] leading-[1.1] mb-8 font-bold tracking-tight">
              Nghệ Thuật Từ <br />
              Than Hoa &amp; Lửa Ấm
            </h2>
            <div className="space-y-5 text-white/70 text-base md:text-lg max-w-lg leading-relaxed">
              <p>
                Mỗi miếng bò tại Mộc được nâng niu trên ngọn lửa than hồng — nơi
                nhiệt độ và thời gian được kiểm soát tỉ mỉ để đánh thức hương vị
                nguyên bản và lớp vỏ cháy cạnh hoàn hảo.
              </p>
              <p>
                Chúng tôi chỉ dùng than hoa tự nhiên chọn lọc kỹ, cháy âm ỉ
                không tạo khói hắc, giữ trọn vị ngọt và độ mềm mọng của từng thớ
                thịt thượng hạng.
              </p>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
