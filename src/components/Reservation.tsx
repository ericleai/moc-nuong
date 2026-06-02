"use client";

import Image from "next/image";
import { images } from "@/lib/images";

export default function Reservation() {
  return (
    <section
      id="booking"
      className="py-24 px-5 md:px-16 relative min-h-[70vh] flex items-center justify-center"
    >
      <div className="absolute inset-0 z-0">
        <Image
          alt="Mộc Nướng Atmosphere"
          className="object-cover"
          src={images.bookingBg}
          fill
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-primary/70 backdrop-blur-[4px]" />
      </div>

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 items-stretch bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[32px] overflow-hidden shadow-2xl">
        {/* Left info */}
        <div className="p-8 md:p-14 text-white bg-primary/20 flex flex-col justify-center">
          <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
            Đặt Bàn
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            Giữ Chỗ <br />
            Tại Mộc
          </h2>
          <p className="text-white/70 text-lg mb-8 leading-relaxed">
            Để chúng tôi chuẩn bị bếp than hồng và những miếng thịt tươi ngon
            nhất đón chào bạn.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-white/80">
              <svg
                className="w-5 h-5 text-accent-rust shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              <span className="font-semibold text-sm">
                Hotline: 1900 1234
              </span>
            </div>
            <div className="flex items-center gap-4 text-white/80">
              <svg
                className="w-5 h-5 text-accent-rust shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
              </svg>
              <span className="font-semibold text-sm">
                Mở cửa: 10:00 - 23:00
              </span>
            </div>
          </div>
        </div>

        {/* Right form */}
        <div className="p-8 md:p-14 bg-white/5 md:border-l border-white/10">
          <form
            className="space-y-7"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <div>
              <label htmlFor="booking-name" className="block text-[10px] uppercase tracking-widest mb-2 text-white/50 font-bold">
                Họ và Tên
              </label>
              <input
                id="booking-name"
                name="name"
                className="w-full bg-transparent border-0 border-b border-white/30 focus:ring-0 focus:border-accent-rust px-0 py-3 transition-all text-white placeholder:text-white/20 text-lg outline-none"
                placeholder="Nguyễn Văn A"
                type="text"
                autoComplete="name"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label htmlFor="booking-date" className="block text-[10px] uppercase tracking-widest mb-2 text-white/50 font-bold">
                  Ngày Đến
                </label>
                <input
                  id="booking-date"
                  name="date"
                  className="w-full bg-transparent border-0 border-b border-white/30 focus:ring-0 focus:border-accent-rust px-0 py-3 transition-all text-white text-lg outline-none"
                  type="date"
                  required
                />
              </div>
              <div>
                <label htmlFor="booking-guests" className="block text-[10px] uppercase tracking-widest mb-2 text-white/50 font-bold">
                  Số Người
                </label>
                <select id="booking-guests" name="guests" className="w-full bg-transparent border-0 border-b border-white/30 focus:ring-0 focus:border-accent-rust px-0 py-3 transition-all appearance-none text-white text-lg outline-none">
                  <option className="bg-primary" value="2">2 Khách</option>
                  <option className="bg-primary" value="4">4 Khách</option>
                  <option className="bg-primary" value="6-10">6-10 Khách</option>
                  <option className="bg-primary" value="10+">Trên 10</option>
                </select>
              </div>
            </div>
            <div className="pt-4">
              <button
                className="w-full bg-accent-rust text-white py-5 rounded-full font-bold text-lg hover:bg-white hover:text-primary transition-all shadow-2xl shadow-accent-rust/30 active:scale-[0.98]"
                type="submit"
              >
                Xác Nhận Đặt Bàn
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
