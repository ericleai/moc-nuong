"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "signature-beef", label: "Signature Beef" },
  { id: "art-of-fire", label: "Art of Fire" },
  { id: "booking-menu", label: "Reservations" },
];

// Height of the fixed Header + sticky MenuNav + this sub-nav, used as scroll offset.
const SCROLL_OFFSET = 182;

export default function BeefSubNav() {
  const [active, setActive] = useState("signature-beef");

  useEffect(() => {
    // The line just below the sticky stack; the last section whose top has
    // crossed it is the one currently in view.
    const line = SCROLL_OFFSET + 16;

    const onScroll = () => {
      let current = sections[0].id;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    const top =
      target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Mục lục trang bò thượng hạng"
      className="sticky top-[136px] z-30 h-11 bg-surface/95 backdrop-blur-xl border-b border-primary/5 overflow-x-auto sticky-tabs"
    >
      <div className="max-w-[1440px] mx-auto h-full px-5 md:px-16 flex justify-start md:justify-center items-center gap-8 md:gap-12 whitespace-nowrap">
        {sections.map((section) => {
          const isActive = active === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(event) => handleClick(event, section.id)}
              aria-current={isActive ? "true" : undefined}
              className={`inline-flex h-full items-center border-b-2 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors ${
                isActive
                  ? "text-primary border-accent-rust"
                  : "text-secondary border-transparent hover:text-primary"
              }`}
            >
              {section.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
