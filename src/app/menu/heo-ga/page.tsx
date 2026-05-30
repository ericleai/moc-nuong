import type { Metadata } from "next";
import MenuNav from "@/components/menu/MenuNav";
import HeoGaSection from "@/components/menu/HeoGaSection";

export const metadata: Metadata = {
  title: "Heo & Gà Than Hoa | Mộc Nướng - Nghệ Thuật Nướng Than Hoa",
  description:
    "Sườn heo mật ong, ba chỉ cháy cạnh, má heo nướng chao và gà ta nướng muối ớt than hoa tại Mộc Nướng. Đại tiệc Heo & Gà tẩm ướp kỳ công cho nhóm bạn.",
};

export default function HeoGaPage() {
  return (
    <>
      <MenuNav />
      <HeoGaSection />
    </>
  );
}
