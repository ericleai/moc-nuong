import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MenuCategories from "@/components/MenuCategories";
import SignatureDishes from "@/components/SignatureDishes";
import SocialDining from "@/components/SocialDining";
import Features from "@/components/Features";
import Offers from "@/components/Offers";
import Locations from "@/components/Locations";
import Reservation from "@/components/Reservation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    absolute: "Mộc Nướng | Nhà Hàng Nướng Than Hoa Artisan Sài Gòn & Hà Nội",
  },
  description:
    "Mộc Nướng — nhà hàng nướng than hoa với bò Wagyu, hải sản tươi, heo gà và lẩu nóng. Không gian sum vầy, bia mát tại Sài Gòn & Hà Nội. Đặt bàn ngay!",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MenuCategories />
        <SignatureDishes />
        <SocialDining />
        <Features />
        <Offers />
        <Locations />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}
