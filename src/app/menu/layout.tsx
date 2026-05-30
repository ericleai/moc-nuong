import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reservation from "@/components/Reservation";

export default function MenuLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="pt-20">{children}</main>
      <div id="booking-menu">
        <Reservation />
      </div>
      <Footer />
    </>
  );
}
