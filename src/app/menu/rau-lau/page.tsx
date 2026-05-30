import type { Metadata } from "next";
import MenuNav from "@/components/menu/MenuNav";
import RauLauSection from "@/components/menu/RauLauSection";

export const metadata: Metadata = {
  title: "Rau & Lẩu | Mộc Nướng - Nghệ Thuật Nướng Than Hoa",
  description:
    "Lẩu nóng đậm đà và rau rừng tươi mát tại Mộc Nướng: lẩu bò mộc, lẩu Thái hải sản, lẩu nấm thanh ngọt, lẩu xương than hoa cùng rau rừng kho quẹt, nấm nướng giấy bạc và món ăn kèm.",
};

export default function VegetableHotpotPage() {
  return (
    <>
      <MenuNav />
      <RauLauSection />
    </>
  );
}
