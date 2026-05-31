import type { Metadata } from "next";
import SeafoodSection from "@/components/menu/SeafoodSection";

export const metadata: Metadata = {
  title: "Hải Sản Nướng Than Hoa Tươi Sống",
  description:
    "Hải sản tươi sống nướng than Binchotan: tôm sú, bạch tuộc nướng cay, hàu phô mai, mực trứng sa tế và cá nướng giấy bạc tại Mộc Nướng.",
};

export default function SeafoodPage() {
  return (
    <SeafoodSection />
  );
}
