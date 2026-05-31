import type { Metadata } from "next";
import MenuHero from "@/components/menu/MenuHero";
import MenuNav from "@/components/menu/MenuNav";
import ComboSection from "@/components/menu/ComboSection";
import BeefOverview from "@/components/menu/BeefOverview";
import HeoGaOverview from "@/components/menu/HeoGaOverview";
import SeafoodOverview from "@/components/menu/SeafoodOverview";
import RauLauOverview from "@/components/menu/RauLauOverview";

export const metadata: Metadata = {
  title: "Thực Đơn | Mộc Nướng - Nghệ Thuật Nướng Than Hoa",
  description:
    "Khám phá thực đơn nướng than hoa tinh túy tại Mộc Nướng: combo trứ danh, bò Wagyu thượng hạng, hải sản tươi sống và nhiều hơn nữa.",
};

export default function MenuPage() {
  return (
    <>
      <MenuHero />
      <MenuNav />
      <ComboSection />
      <BeefOverview />
      <HeoGaOverview />
      <SeafoodOverview />
      <RauLauOverview />
    </>
  );
}
