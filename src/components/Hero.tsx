import Link from "next/link";
import Image from "next/image";
import { images } from "@/lib/images";

export default function Hero() {
  return (
    <section className="relative min-h-[78vh] md:min-h-[80vh] flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <Image
          alt="Mộc Nướng - Nghệ thuật nướng than hoa"
          className="object-cover scale-105"
          src={images.hero}
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-gradient absolute inset-0" />
      </div>

      <div className="relative z-10 px-5 md:px-16 max-w-[1440px] mx-auto w-full text-white">
        <div className="max-w-3xl">
          <span className="inline-block py-1.5 px-4 border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-[0.25em] mb-6 bg-white/5 backdrop-blur-sm">
            Nghệ Thuật Nướng Than Hoa
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
            Khói Than —{" "}
            <span className="text-accent-rust">Bia Mát</span> — Bạn Hiền
          </h1>
          <p className="text-lg md:text-xl text-white/85 max-w-xl leading-relaxed mb-10">
            Tụ tập phố thị với thịt nướng than hồng, bia lạnh sảng khoái và
            những cuộc vui bất tận kéo dài tới khuya giữa lòng Sài Gòn.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link
              href="/menu"
              className="bg-accent-rust text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-white hover:text-primary transition-all shadow-xl shadow-black/20"
            >
              Khám Phá Menu
            </Link>
            <Link
              href="#booking"
              className="border border-white/30 text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-white/10 backdrop-blur-sm transition-all"
            >
              Đặt Bàn Ngay
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="text-[9px] uppercase tracking-[0.3em] text-white font-bold">
          Cuộn để khám phá
        </span>
        <svg
          className="w-6 h-6 text-white animate-bounce"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
