"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/menu", label: "Thực Đơn", match: (p: string) => p.startsWith("/menu") },
  { href: "/cau-chuyen", label: "Câu Chuyện", match: (p: string) => p === "/cau-chuyen" },
  { href: "/chi-nhanh", label: "Chi Nhánh", match: (p: string) => p === "/chi-nhanh" },
  { href: "/#contact", label: "Liên Hệ", match: () => false },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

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
          {navLinks.map((link) => {
            const active = link.match(pathname);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm tracking-wide transition-colors ${
                  active
                    ? "text-accent-rust font-semibold"
                    : "text-secondary hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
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
          {navLinks.map((link) => {
            const active = link.match(pathname);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`block text-base ${
                  active ? "text-accent-rust font-semibold" : "text-secondary"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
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
