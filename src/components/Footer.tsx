import Link from "next/link";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-primary relative overflow-hidden text-surface/80 pt-[var(--spacing-section)] pb-12 border-t border-white/5"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-16 relative z-10">
        <h2 className="sr-only">Thông Tin Mộc Nướng</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-6">
            <div className="font-bold text-3xl text-white tracking-tighter">
              Mộc Nướng
            </div>
            <p className="text-base leading-relaxed text-white/50">
              Nơi ngọn lửa than hồng kết nối tinh hoa nguyên bản với nghệ thuật
              ẩm thực đương đại, mang đến trải nghiệm nướng Artisan đích thực.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href="#"
                className="text-white/60 hover:text-accent-rust transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-accent-rust transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-accent-rust transition-colors"
                aria-label="TikTok"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.18-1.3-.52-.28-1-.59-1.43-.96-.02 2.23.01 4.46-.01 6.69-.03 1.41-.39 2.84-1.2 4.03-1.01 1.5-2.68 2.53-4.48 2.82-1.85.3-3.83-.09-5.38-1.21-1.55-1.12-2.58-2.92-2.73-4.83-.24-2.18.57-4.43 2.15-5.96 1.46-1.42 3.56-2.13 5.6-1.95v4.03c-1.04-.13-2.13.13-2.95.8-.81.65-1.28 1.69-1.21 2.73.04.99.6 1.92 1.48 2.37.93.48 2.07.41 2.93-.2.71-.5 1.12-1.33 1.12-2.18V.02z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation" className="space-y-6">
            <h3 className="text-white font-bold text-xs uppercase tracking-[0.3em]">
              Khám Phá
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/menu"
                  className="hover:text-accent-rust transition-colors"
                >
                  Thực Đơn
                </Link>
              </li>
              <li>
                <Link
                  href="/cau-chuyen"
                  className="hover:text-accent-rust transition-colors"
                >
                  Câu Chuyện
                </Link>
              </li>
              <li>
                <Link
                  href="/chi-nhanh"
                  className="hover:text-accent-rust transition-colors"
                >
                  Chi Nhánh
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-accent-rust transition-colors"
                >
                  Sự Kiện
                </a>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="text-white font-bold text-xs uppercase tracking-[0.3em]">
              Liên Hệ
            </h3>
            <address className="space-y-5 not-italic">
              <div className="flex gap-3">
                <svg
                  className="w-5 h-5 text-accent-rust shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <span className="text-sm leading-relaxed">
                  98 Nguyễn Huệ, Quận 1, TP. HCM
                  <br />
                  12 Nhà Thờ, Hoàn Kiếm, Hà Nội
                </span>
              </div>
              <div className="flex gap-3">
                <svg
                  className="w-5 h-5 text-accent-rust shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                <a href="tel:19001234" className="text-sm hover:text-accent-rust transition-colors">1900 1234</a>
              </div>
              <div className="flex gap-3">
                <svg
                  className="w-5 h-5 text-accent-rust shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                <a href="mailto:hello@mocnuong.com" className="text-sm hover:text-accent-rust transition-colors">hello@mocnuong.com</a>
              </div>
            </address>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-white font-bold text-xs uppercase tracking-[0.3em]">
              Đăng Ký Ưu Đãi
            </h3>
            <p className="text-sm text-white/50 leading-relaxed">
              Nhận thông báo về các ưu đãi đặc quyền và sự kiện ẩm thực mới
              nhất.
            </p>
            <form aria-label="Newsletter signup" className="relative">
              <label htmlFor="footer-email" className="sr-only">Email của bạn</label>
              <input
                id="footer-email"
                className="w-full bg-transparent border-0 border-b border-white/20 focus:ring-0 focus:border-accent-rust px-0 py-3 text-white placeholder:text-white/20 transition-all outline-none text-sm"
                placeholder="Email của bạn"
                type="email"
              />
              <button
                className="absolute right-0 bottom-3 text-accent-rust hover:text-white transition-colors font-bold uppercase tracking-widest text-[10px]"
                type="submit"
              >
                Gửi đi
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-semibold opacity-40 text-white">
          <p>© <time dateTime="2026">2026</time> Mộc Nướng Artisan Hearth. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-accent-rust transition-colors">
              Chính sách bảo mật
            </a>
            <a href="#" className="hover:text-accent-rust transition-colors">
              Điều khoản dịch vụ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
