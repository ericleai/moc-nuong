import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { images } from "@/lib/images";
import { SITE_URL, restaurant } from "@/lib/restaurant";

export const metadata: Metadata = {
  title: "Hệ Thống Chi Nhánh",
  description:
    "Hệ thống chi nhánh Mộc Nướng tại Sài Gòn và Hà Nội. Địa chỉ, giờ mở cửa, hotline đặt bàn và chỉ đường tới không gian nướng than hoa gần bạn nhất.",
};

type Branch = {
  name: string;
  area: string;
  address: string;
  phone: string;
  hours: string;
  image: string;
  mapQuery: string;
  featured?: boolean;
};

const branches: Branch[] = [
  {
    name: "Saigon Garden",
    area: "Quận 1, TP.HCM",
    address: "98 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh",
    phone: "1900 1234",
    hours: "10:00 – 23:00 (T2 – CN)",
    image: images.locationSaigon,
    mapQuery: "98 Nguyen Hue, Ben Nghe, Quan 1, Ho Chi Minh",
    featured: true,
  },
  {
    name: "Hanoi Hearth",
    area: "Hoàn Kiếm, Hà Nội",
    address: "12 Nhà Thờ, Phường Hàng Trống, Quận Hoàn Kiếm, Hà Nội",
    phone: "1900 1234",
    hours: "10:00 – 23:00 (T2 – CN)",
    image: images.locationHanoi,
    mapQuery: "12 Nha Tho, Hang Trong, Hoan Kiem, Ha Noi",
  },
];

const branchesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: branches.map((b, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Restaurant",
      name: `${restaurant.name} — ${b.name}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: b.address,
        addressLocality: b.area,
        addressCountry: "VN",
      },
      telephone: b.phone,
      openingHours: "Mo-Su 10:00-23:00",
      servesCuisine: [...restaurant.servesCuisine],
      priceRange: restaurant.priceRange,
      url: `${SITE_URL}/chi-nhanh`,
    },
  })),
};

export default function BranchesPage() {
  return (
    <>
      <JsonLd data={branchesSchema} />
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <header className="relative h-[60vh] md:h-[68vh] w-full flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src={images.locationSaigon}
              alt="Không gian chi nhánh Mộc Nướng"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/50 to-primary/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
          </div>
          <div className="relative z-10 px-5 md:px-16 max-w-[1440px] mx-auto w-full text-white">
            <div className="max-w-2xl">
              <span className="inline-block py-1.5 px-4 border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-[0.25em] mb-6 bg-white/5 backdrop-blur-sm">
                Our Spaces
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
                Ghé Chơi Với <br />
                Mộc Nướng
              </h1>
              <p className="text-base md:text-lg text-white/85 max-w-xl leading-relaxed">
                Từ con hẻm rôm rả Sài Gòn đến góc phố cổ trầm mặc Hà Nội — mỗi
                không gian là một bản sắc riêng hòa quyện cùng khói than.
              </p>
            </div>
          </div>
        </header>

        {/* Danh sách chi nhánh */}
        <section className="py-[var(--spacing-section)] px-5 md:px-16 max-w-[1440px] mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
              Hệ Thống Chi Nhánh
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight tracking-tight">
              Tìm Mộc Gần Bạn
            </h2>
          </div>

          <div className="space-y-10 md:space-y-12">
            {branches.map((b, index) => (
              <article
                key={b.name}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center bg-surface-container rounded-3xl overflow-hidden border border-primary/5 shadow-sm"
              >
                {/* Ảnh */}
                <div
                  className={`relative h-[280px] md:h-[420px] w-full ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={b.image}
                    alt={`Chi nhánh ${b.name} - ${b.area}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  {b.featured && (
                    <span className="absolute top-5 left-5 bg-accent-rust text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg">
                      Chi nhánh chính
                    </span>
                  )}
                </div>

                {/* Thông tin */}
                <div className="p-8 md:p-12">
                  <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.25em] block mb-3">
                    {b.area}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-primary mb-6 tracking-tight">
                    {b.name}
                  </h3>

                  <ul className="space-y-4 mb-8">
                    <li className="flex gap-3 text-on-surface/80">
                      <svg className="w-5 h-5 text-accent-rust shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                      </svg>
                      <span className="leading-relaxed">{b.address}</span>
                    </li>
                    <li className="flex gap-3 text-on-surface/80">
                      <svg className="w-5 h-5 text-accent-rust shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                      </svg>
                      <a href={`tel:${b.phone.replace(/\s/g, "")}`} className="leading-relaxed hover:text-accent-rust transition-colors">
                        {b.phone}
                      </a>
                    </li>
                    <li className="flex gap-3 text-on-surface/80">
                      <svg className="w-5 h-5 text-accent-rust shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                      </svg>
                      <span className="leading-relaxed">{b.hours}</span>
                    </li>
                  </ul>

                  <div className="flex flex-wrap gap-4">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapQuery)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide hover:bg-accent-rust transition-all shadow-lg shadow-primary/10"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                      </svg>
                      Chỉ Đường
                    </a>
                    <Link
                      href="/#booking"
                      className="inline-flex items-center gap-2 border border-primary/20 text-primary px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide hover:bg-primary hover:text-white transition-all"
                    >
                      Đặt Bàn
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CTA đặt bàn */}
        <section className="pb-[var(--spacing-section)] px-5 md:px-16 max-w-[1440px] mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-primary text-white p-10 md:p-20 text-center">
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-rust/10 rounded-full blur-[120px] -translate-x-1/3 translate-y-1/3" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight tracking-tight">
                Giữ Chỗ Tại Mộc
              </h2>
              <p className="text-white/70 text-base md:text-lg mb-10 leading-relaxed">
                Để chúng tôi chuẩn bị bếp than hồng và những miếng thịt tươi ngon
                nhất đón chào bạn.
              </p>
              <Link
                href="/#booking"
                className="inline-flex bg-accent-rust text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-white hover:text-primary transition-all shadow-xl shadow-black/20"
              >
                Đặt Bàn Ngay
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
