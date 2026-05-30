"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const categories = [
  { href: "/menu", label: "Combo Signature" },
  { href: "/menu/bo-thuong-hang", label: "Bò Thượng Hạng" },
  { href: "/menu/heo-ga", label: "Heo & Gà" },
  { href: "/menu/hai-san", label: "Hải Sản Biển Khơi" },
  { href: "/menu/rau-lau", label: "Rau & Lẩu" },
];

export default function MenuNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Danh mục thực đơn"
      className="sticky top-20 z-40 h-14 bg-surface/95 backdrop-blur-xl border-b border-primary/5 overflow-x-auto sticky-tabs"
    >
      <div className="max-w-[1440px] mx-auto h-full px-5 md:px-16 flex justify-start md:justify-center items-center gap-7 md:gap-12 whitespace-nowrap">
        {categories.map((category) => {
          const isActive = pathname === category.href;
          return (
            <Link
              key={category.href}
              href={category.href}
              aria-current={isActive ? "page" : undefined}
              className={`inline-flex h-full items-center border-b-2 text-xs md:text-sm font-semibold uppercase tracking-wider transition-colors ${
                isActive
                  ? "text-primary border-accent-rust"
                  : "text-secondary border-transparent hover:text-primary"
              }`}
            >
              {category.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
