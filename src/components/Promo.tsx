import Image from "next/image";
import { images } from "@/lib/images";

export default function Promo() {
  return (
    <section className="overflow-hidden relative group">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px] lg:min-h-[700px] bg-primary">
        <div className="flex flex-col justify-center p-10 md:p-16 lg:p-24 z-10 relative">
          <div className="absolute top-0 left-0 w-full h-full bg-accent-rust/5 blur-[150px] pointer-events-none" />
          <svg
            className="w-16 h-16 text-accent-rust mb-8 group-hover:rotate-12 transition-transform duration-700 relative z-10"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M21 5V3H3v2l8 9v5H6v2h12v-2h-5v-5l8-9zM7.43 7L5.66 5h12.69l-1.78 2H7.43z" />
          </svg>
          <h2 className="text-white mb-8 text-4xl md:text-5xl lg:text-6xl font-bold leading-[0.95] tracking-tight relative z-10">
            Kèo Thơm: Tháp Bia & Combo Nướng
          </h2>
          <p className="text-white/70 mb-12 max-w-xl text-lg md:text-xl font-light leading-relaxed relative z-10">
            Thứ 2 đến Thứ 5 hàng tuần: Giảm ngay 20% cho tất cả tháp bia khi
            dùng cùng set menu nướng. Chill sau giờ làm chưa bao giờ đã đến
            thế!
          </p>
          <div className="relative z-10">
            <button className="bg-accent-rust text-white px-12 py-5 text-sm font-bold uppercase tracking-wider transition-all hover:scale-105 hover:bg-accent-rust-dark shadow-2xl shadow-accent-rust/20 rounded-2xl active:scale-95">
              Nhận Ưu Đãi Ngay
            </button>
          </div>
        </div>
        <div className="relative min-h-[350px] lg:min-h-0 overflow-hidden">
          <Image
            alt="Vietnamese BBQ and Beer"
            className="object-cover scale-110 group-hover:scale-100 transition-transform duration-[3000ms] ease-out"
            src={images.promoBeer}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/30 to-transparent" />
        </div>
      </div>
    </section>
  );
}
