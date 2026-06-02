import Link from "next/link";
import Image from "next/image";
import { images } from "@/lib/images";

const dishes = [
  {
    name: "Bò Wagyu Nướng Than Củi",
    description:
      "Thịt bò Wagyu vân mỡ tuyệt hảo hòa quyện cùng bơ thảo mộc độc bản, nướng xèo xèo trên than hồng rực lửa.",
    image: images.wagyuBeef,
    tag: "Premium Selection",
    large: true,
  },
  {
    name: "Tôm Càng Nướng Bơ Tỏi",
    description:
      "Tôm càng tươi rói, thịt chắc ngọt được phủ lớp sốt bơ tỏi thơm lừng, cháy cạnh đầy kích thích.",
    image: images.shrimpButter,
    tag: "Signature",
    large: false,
  },
];

export default function SignatureDishes() {
  return (
    <section className="py-[var(--spacing-section)] px-5 md:px-16 max-w-[1440px] mx-auto">
      <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.2em] block mb-3">
            Tuyển Chọn Đặc Biệt
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight tracking-tight">
            Hương Vị Bản Địa
          </h2>
        </div>
        <p className="max-w-sm text-secondary text-base border-l-2 border-accent-rust/20 pl-6">
          Mỗi món ăn là một chương trong câu chuyện về lửa và nguyên liệu, được
          chúng tôi sắp đặt để mang lại trải nghiệm trọn vẹn.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Large Feature Card */}
        <article className="md:col-span-8 group relative overflow-hidden rounded-3xl border border-outline-variant/30 bg-white shadow-xl shadow-black/5 transition-all duration-700 hover:-translate-y-2">
          <div className="grid md:grid-cols-2 h-full">
            <div className="overflow-hidden h-64 md:h-full relative">
              <Image
                alt={dishes[0].name}
                className="object-cover scale-110 group-hover:scale-100 transition-transform duration-[1500ms] ease-out"
                src={dishes[0].image}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <span className="text-accent-rust text-[10px] font-bold tracking-widest mb-4 uppercase">
                {dishes[0].tag}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-6 leading-tight tracking-tight">
                {dishes[0].name}
              </h3>
              <p className="text-on-surface/70 mb-8 leading-relaxed">
                {dishes[0].description}
              </p>
              <Link
                href="/menu"
                className="flex items-center gap-3 text-accent-rust text-sm font-bold uppercase tracking-widest group-hover:gap-5 transition-all"
              >
                Chi tiết món
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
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
          </div>
        </article>

        {/* Small Card */}
        <article className="md:col-span-4 group relative overflow-hidden rounded-3xl border border-outline-variant/30 bg-white shadow-xl shadow-black/5 transition-all duration-700 hover:-translate-y-2">
          <div className="aspect-[4/5] overflow-hidden relative">
            <Image
              alt={dishes[1].name}
              className="object-cover scale-110 group-hover:scale-100 transition-transform duration-[1500ms] ease-out"
              src={dishes[1].image}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <span className="inline-block px-3 py-1 bg-accent-rust text-[10px] font-bold uppercase tracking-widest rounded mb-3">
                {dishes[1].tag}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold mb-3 leading-tight tracking-tight">
                {dishes[1].name}
              </h3>
              <p className="text-white/80 line-clamp-2 text-sm leading-relaxed">
                {dishes[1].description}
              </p>
            </div>
          </div>
        </article>

        {/* Bottom CTA */}
        <div className="md:col-span-12 bg-primary text-white p-10 md:p-16 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden shadow-2xl shadow-primary/20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2" />
          <div className="flex flex-col sm:flex-row items-center gap-8 relative z-10">
            <div className="bg-accent-rust/20 p-6 rounded-2xl border border-accent-rust/30">
              <svg
                className="w-12 h-12 text-accent-rust"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight">
                Triết Lý Nướng Than
              </h3>
              <p className="opacity-70 max-w-xl text-lg font-light leading-relaxed">
                Than trắng không khói. Nguyên liệu tươi trong ngày. Giữ trọn
                tinh hoa ẩm thực nướng Việt Nam.
              </p>
            </div>
          </div>
          <Link
            href="/menu"
            className="bg-accent-rust text-white px-10 py-5 rounded-xl text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-primary transition-all shadow-2xl active:scale-95 whitespace-nowrap relative z-10"
          >
            Xem Toàn Bộ Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
