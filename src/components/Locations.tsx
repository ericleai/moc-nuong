import Image from "next/image";
import { images } from "@/lib/images";

const locations = [
  {
    name: "Saigon Garden",
    area: "Quận 1, TP.HCM",
    address: "98 Nguyễn Huệ, Phường Bến Nghé",
    image: images.locationSaigon,
    featured: true,
  },
  {
    name: "Hanoi Hearth",
    area: "Hoàn Kiếm, Hà Nội",
    address: "12 Nhà Thờ, Phường Hàng Trống",
    image: images.locationHanoi,
    featured: false,
  },
];

export default function Locations() {
  return (
    <section
      id="locations"
      className="py-[var(--spacing-section)] px-5 md:px-16 max-w-[1440px] mx-auto"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
        <div>
          <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">
            Our Spaces
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary tracking-tight">
            Ghé Chơi Với Mộc Nướng
          </h2>
        </div>
        <p className="text-on-surface/70 max-w-md font-light text-lg border-l-2 border-accent-rust/30 pl-8 leading-relaxed">
          Từ con hẻm rôm rả Sài Gòn đến góc phố cổ trầm mặc Hà Nội. Mỗi không
          gian là một bản sắc riêng hòa quyện cùng khói than.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {locations.map((loc) => (
          <article
            key={loc.name}
            className="group relative overflow-hidden rounded-3xl h-[360px] md:h-[460px] shadow-2xl cursor-pointer"
          >
            <Image
              alt={`Chi nhánh ${loc.name} - ${loc.area}`}
              className="object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
              src={loc.image}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/20 to-transparent opacity-90" />
            <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-700">
              <div>
                <span
                  className={`${
                    loc.featured
                      ? "bg-accent-rust"
                      : "bg-outline/50 backdrop-blur-md"
                  } text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase mb-4 inline-block tracking-wider shadow-lg`}
                >
                  {loc.area}
                </span>
                <h3 className="text-2xl md:text-3xl text-white font-bold tracking-tight mb-2">
                  {loc.name}
                </h3>
                <address className="text-white/60 text-base font-light not-italic">
                  {loc.address}
                </address>
              </div>
              <button className="bg-white/10 backdrop-blur-xl text-white border border-white/20 px-8 py-4 rounded-2xl text-sm font-semibold tracking-wide hover:bg-white hover:text-primary transition-all shrink-0">
                Chỉ đường
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
