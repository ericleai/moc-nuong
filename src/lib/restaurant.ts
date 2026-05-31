// Thông tin doanh nghiệp dùng chung cho JSON-LD schema & các trang.
// LƯU Ý: hotline/email là dữ liệu mẫu (placeholder) — thay khi có thông tin thật.

export const SITE_URL = "https://mocnuong.vercel.app";

export const restaurant = {
  name: "Mộc Nướng",
  legalName: "Mộc Nướng Artisan Hearth",
  description:
    "Nhà hàng nướng than hoa Artisan: bò Wagyu, heo gà, hải sản tươi và lẩu nóng. Không gian sum vầy cùng bia mát giữa lòng Sài Gòn và Hà Nội.",
  url: SITE_URL,
  telephone: "1900 1234",
  priceRange: "$$",
  servesCuisine: ["Vietnamese", "Barbecue", "Vietnamese BBQ"],
  image: `${SITE_URL}/images/home/hero-bbq-garden.webp`,
  openingHours: "Mo-Su 10:00-23:00",
  branches: [
    {
      name: "Mộc Nướng — Saigon Garden",
      street: "98 Nguyễn Huệ, Phường Bến Nghé",
      city: "TP. Hồ Chí Minh",
      country: "VN",
    },
    {
      name: "Mộc Nướng — Hanoi Hearth",
      street: "12 Nhà Thờ, Phường Hàng Trống",
      city: "Hà Nội",
      country: "VN",
    },
  ],
} as const;
