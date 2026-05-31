import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import { restaurant, SITE_URL } from "@/lib/restaurant";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mộc Nướng | Nghệ Thuật Nướng Than Hoa",
    template: "%s | Mộc Nướng",
  },
  description:
    "Trải nghiệm ẩm thực nướng than hoa đỉnh cao. Nguyên liệu tươi ngon, than Binchotan thượng hạng, không gian Artisan đậm chất Việt Nam.",
  keywords: [
    "mộc nướng",
    "nướng than hoa",
    "nhà hàng nướng",
    "bbq việt nam",
    "wagyu",
    "hải sản nướng",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Mộc Nướng | Nghệ Thuật Nướng Than Hoa",
    description: "Trải nghiệm ẩm thực nướng than hoa đỉnh cao tại Mộc Nướng.",
    type: "website",
    locale: "vi_VN",
    url: SITE_URL,
    siteName: "Mộc Nướng",
    images: [
      {
        url: "/images/home/hero-bbq-garden.webp",
        width: 1672,
        height: 941,
        alt: "Mộc Nướng - Nghệ thuật nướng than hoa",
      },
    ],
  },
};

// JSON-LD: Restaurant schema áp dụng toàn site
const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: restaurant.name,
  legalName: restaurant.legalName,
  description: restaurant.description,
  url: restaurant.url,
  telephone: restaurant.telephone,
  priceRange: restaurant.priceRange,
  servesCuisine: [...restaurant.servesCuisine],
  image: restaurant.image,
  openingHours: restaurant.openingHours,
  address: restaurant.branches.map((b) => ({
    "@type": "PostalAddress",
    streetAddress: b.street,
    addressLocality: b.city,
    addressCountry: b.country,
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} scroll-smooth`}>
      <body className="min-h-screen" suppressHydrationWarning>
        <JsonLd data={restaurantSchema} />
        {children}
      </body>
    </html>
  );
}
