import type { Metadata } from "next";
import MenuNav from "@/components/menu/MenuNav";
import BeefSection from "@/components/menu/BeefSection";

export const metadata: Metadata = {
  title: "Bò Thượng Hạng | Mộc Nướng - Nghệ Thuật Nướng Than Hoa",
  description:
    "Bò Wagyu vân mỡ cẩm thạch, sườn bò Mỹ, dẻ sườn Úc nướng than hoa tại Mộc Nướng. Đại tiệc bò than hoa và combo bò & bia cho nhóm bạn.",
};

export default function BeefPage() {
  return (
    <>
      <MenuNav />
      <BeefSection />
    </>
  );
}
