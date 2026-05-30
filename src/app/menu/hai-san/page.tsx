import type { Metadata } from "next";
import MenuNav from "@/components/menu/MenuNav";
import SeafoodSection from "@/components/menu/SeafoodSection";

export const metadata: Metadata = {
  title: "Hải Sản Biển Khơi | Mộc Nướng - Nghệ Thuật Nướng Than Hoa",
  description:
    "Hải sản tươi sống nướng than Binchotan: tôm sú, bạch tuộc nướng cay, hàu phô mai, mực trứng sa tế và cá nướng giấy bạc tại Mộc Nướng.",
};

export default function SeafoodPage() {
  return (
    <>
      <MenuNav />
      <SeafoodSection />
    </>
  );
}
