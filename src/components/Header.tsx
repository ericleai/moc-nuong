"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 h-20 transition-all duration-500 ${
        scrolled
          ? "bg-surface/95 backdrop-blur-xl shadow-lg"
          : "bg-surface/90 backdrop-blur-md"
      } border-b border-primary/5`}
    >
      <nav aria-label="Primary navigation" className="flex justify-between items-center h-full px-5 md:px-16 max-w-[1440px] mx-auto">
        <Link
          href="/"
          className="font-bold text-2xl text-primary tracking-tighter"
        >
          Mộc Nướng
        </Link>

        <div className="hidden md:flex items-center gap-10">
          <Link
            href="/menu"
            className="text-primary font-semibold text-sm tracking-wide hover:text-accent-rust transition-colors"
          >
            Thực Đơn
          </Link>
          <Link
            href="/cau-chuyen"
            className="text-secondary text-sm tracking-wide hover:text-primary transition-colors"
          >
            Câu Chuyện
          </Link>
          <Link
            href="/chi-nhanh"
            className="text-secondary text-sm tracking-wide hover:text-primary transition-colors"
          >
            Chi Nhánh
          </Link>
          <Link
            href="/#contact"
            className="text-secondary text-sm tracking-wide hover:text-primary transition-colors"
          >
            Liên Hệ
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/#booking"
            className="hidden sm:inline-flex bg-primary text-white px-7 py-2.5 rounded-full text-sm font-semibold tracking-wide hover:bg-accent-rust transition-all active:scale-95 shadow-lg shadow-primary/10"
          >
            Đặt Bàn
          </Link>

          <button
            className="md:hidden p-2 text-primary"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <nav aria-label="Mobile navigation" className="md:hidden bg-surface border-t border-outline-variant/30 px-5 py-6 space-y-4">
          <Link
            href="/menu"
            className="block text-primary font-semibold text-base"
            onClick={() => setMobileOpen(false)}
          >
            Thực Đơn
          </Link>
          <Link
            href="/cau-chuyen"
            className="block text-secondary text-base"
            onClick={() => setMobileOpen(false)}
          >
            Câu Chuyện
          </Link>
          <Link
            href="/chi-nhanh"
            className="block text-secondary text-base"
            onClick={() => setMobileOpen(false)}
          >
            Chi Nhánh
          </Link>
          <Link
            href="/#booking"
            className="block bg-primary text-white text-center py-3 rounded-full font-semibold"
            onClick={() => setMobileOpen(false)}
          >
            Đặt Bàn
          </Link>
        </nav>
      )}
    </header>
  );
}
