import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Câu Chuyện Thương Hiệu",
  description:
    "Hành trình của Mộc Nướng: từ ngọn lửa than hồng bên hè phố Sài Gòn đến nghệ thuật nướng Artisan. Triết lý nguyên bản, nguyên liệu tươi và văn hóa sum vầy.",
};

const pillars = [
  {
    title: "Than Hoa Tự Nhiên",
    desc: "Chỉ dùng than hoa tuyển chọn, cháy âm ỉ không khói hắc, giữ trọn vị ngọt và tạo lớp cháy cạnh thơm nồng đặc trưng.",
    icon: (
      <path d="M12 2c1 3-1 4-1 6a3 3 0 006 0c0-1 0-2-1-3 2 1 4 4 4 8a8 8 0 11-16 0c0-3 2-6 5-8-1 2 0 3 1 4 .5-2 1-5 3-7z" />
    ),
  },
  {
    title: "Nguyên Liệu Trong Ngày",
    desc: "Thịt, hải sản và rau rừng được tuyển mỗi sáng, đảm bảo độ tươi rói và an toàn cho từng bàn tiệc.",
    icon: (
      <path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
    ),
  },
  {
    title: "Văn Hóa Sum Vầy",
    desc: "Bên bếp than hồng, mọi khoảng cách được xóa bỏ. Đó là tiếng cười, tháp bia mát và những câu chuyện không hồi kết.",
    icon: (
      <path d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    ),
  },
];

const milestones = [
  {
    year: "2025",
    title: "Ấp Ủ Ý Tưởng",
    desc: "Mộc Nướng nhen nhóm từ tình yêu với những buổi tối quây quần bên bếp than hồng và ước mơ về một không gian nướng Artisan đúng chất Việt.",
  },
  {
    year: "2026",
    title: "Ngọn Lửa Đầu Tiên",
    desc: "Khai trương Saigon Garden — không gian đầu tiên giữa lòng Quận 1, nơi bếp than hồng chính thức đỏ lửa đón những vị khách thân thương.",
  },
  {
    year: "2026",
    title: "Định Hình Artisan",
    desc: "Hoàn thiện công thức tẩm ướp và quy trình nướng than hoa chuẩn mực, tạo nên dấu ấn hương vị riêng của nhà Mộc.",
  },
  {
    year: "Tương lai",
    title: "Hành Trình Phía Trước",
    desc: "Từng bước mang tinh thần Mộc đến nhiều thực khách hơn, biến mỗi không gian thành điểm hẹn của những cuộc vui sum vầy.",
  },
];

const values = [
  { stat: "100%", label: "Than hoa tự nhiên" },
  { stat: "2026", label: "Năm thành lập" },
  { stat: "50+", label: "Món nướng & lẩu" },
  { stat: "1", label: "Niềm tin vào lửa" },
];

export default function StoryPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <header className="relative h-[60vh] md:h-[68vh] w-full flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src={images.socialDining}
              alt="Không gian sum vầy bên bếp than hồng tại Mộc Nướng"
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
                Our Story
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
                Câu Chuyện <br />
                Bên Bếp Than Hồng
              </h1>
              <p className="text-base md:text-lg text-white/85 max-w-xl leading-relaxed">
                Từ một góc bếp nhỏ ven đường đến nghệ thuật nướng Artisan, Mộc
                Nướng giữ trọn một niềm tin: lửa than hồng đánh thức hương vị
                nguyên bản và kết nối những tâm hồn.
              </p>
            </div>
          </div>
        </header>

        {/* Khởi nguồn */}
        <section className="py-[var(--spacing-section)] px-5 md:px-16 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
            <div className="relative">
              <div className="relative h-[400px] md:h-[560px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src={images.promoBeer}
                  alt="Bàn nướng than hoa cùng tháp bia mát tại Mộc Nướng"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-4 md:-left-10 w-44 h-44 bg-primary text-white rounded-3xl shadow-2xl flex flex-col items-center justify-center p-6 text-center border-8 border-surface z-20">
                <span className="text-4xl font-bold leading-none mb-2">2026</span>
                <span className="text-[10px] uppercase tracking-[0.25em] font-bold opacity-80">
                  Năm khởi nguồn
                </span>
              </div>
            </div>
            <div>
              <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
                Khởi Nguồn
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-8 leading-tight tracking-tight">
                Nơi Tất Cả Bắt Đầu
              </h2>
              <div className="space-y-5 text-on-surface/70 text-base md:text-lg leading-relaxed font-light">
                <p>
                  Mộc Nướng ra đời từ tình yêu giản dị với những buổi tối quây
                  quần bên bếp than. Ngọn lửa hồng, miếng thịt xèo xèo cháy cạnh
                  và tiếng cười bạn bè — đó là khởi đầu của tất cả.
                </p>
                <p>
                  Chúng tôi tin rằng ẩm thực nướng không chỉ là làm chín nguyên
                  liệu, mà là nghệ thuật của thời gian, nhiệt độ và cảm xúc. Mỗi
                  món ăn là một chương trong câu chuyện về lửa và nguyên liệu.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Triết lý — 3 trụ cột */}
        <section className="bg-primary text-white py-[var(--spacing-section)]">
          <div className="max-w-[1440px] mx-auto px-5 md:px-16">
            <div className="text-center mb-12 md:mb-16">
              <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
                The Artisan Spirit
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                Triết Lý Của Mộc
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {pillars.map((p) => (
                <article
                  key={p.title}
                  className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 hover:bg-white/10 transition-colors"
                >
                  <div className="w-14 h-14 rounded-2xl bg-accent-rust/15 text-accent-rust flex items-center justify-center mb-6">
                    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      {p.icon}
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{p.title}</h3>
                  <p className="text-white/60 leading-relaxed">{p.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline cột mốc */}
        <section className="py-[var(--spacing-section)] px-5 md:px-16 max-w-[1440px] mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
              Hành Trình
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight tracking-tight">
              Những Cột Mốc Đáng Nhớ
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {milestones.map((m) => (
              <article
                key={m.year}
                className="relative bg-surface-container rounded-3xl p-8 border border-primary/5"
              >
                {/^\d{4}$/.test(m.year) ? (
                  <time
                    dateTime={m.year}
                    className="text-accent-rust text-4xl md:text-5xl font-bold block mb-4"
                  >
                    {m.year}
                  </time>
                ) : (
                  <span className="text-accent-rust text-4xl md:text-5xl font-bold block mb-4">
                    {m.year}
                  </span>
                )}
                <h3 className="text-lg font-bold text-primary mb-3">{m.title}</h3>
                <p className="text-secondary text-sm leading-relaxed">{m.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Giá trị — số liệu */}
        <section className="bg-surface-container py-16 md:py-20">
          <div className="max-w-[1440px] mx-auto px-5 md:px-16">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {values.map((v) => (
                <div key={v.label}>
                  <div className="text-4xl md:text-6xl font-bold text-primary mb-2 tracking-tight">
                    {v.stat}
                  </div>
                  <div className="text-secondary text-xs md:text-sm uppercase tracking-[0.2em] font-semibold">
                    {v.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-[var(--spacing-section)] px-5 md:px-16 max-w-[1440px] mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-primary text-white p-10 md:p-20 text-center">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent-rust/10 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight tracking-tight">
                Trở Thành Một Phần Của Câu Chuyện
              </h2>
              <p className="text-white/70 text-base md:text-lg mb-10 leading-relaxed">
                Ghé Mộc Nướng để viết tiếp chương tiếp theo cùng chúng tôi — bên
                bếp than hồng, ly bia mát và những người bạn hiền.
              </p>
              <div className="flex flex-wrap gap-5 justify-center">
                <Link
                  href="/menu"
                  className="bg-accent-rust text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-white hover:text-primary transition-all shadow-xl shadow-black/20"
                >
                  Khám Phá Menu
                </Link>
                <Link
                  href="/chi-nhanh"
                  className="border border-white/30 text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-white/10 transition-all"
                >
                  Tìm Chi Nhánh
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
