import Link from "next/link";

// Nội dung ưu đãi là mẫu (placeholder) cho giai đoạn startup 2026 — thay khi có chương trình thật.
const offers = [
  {
    tag: "Khai trương",
    title: "Ưu Đãi Khai Trương",
    highlight: "Giảm 15%",
    description:
      "toàn bộ hóa đơn trong tuần đầu khai trương. Cùng bạn bè khám phá hương vị than hoa nhà Mộc.",
  },
  {
    tag: "Thành viên",
    title: "Thành Viên Nhà Mộc",
    highlight: "Giảm 5%",
    description:
      "mỗi lần ghé quán và tích điểm đổi quà. Đăng ký nhanh chỉ với số điện thoại.",
  },
  {
    tag: "Sinh nhật",
    title: "Sinh Nhật Tại Mộc",
    highlight: "Tặng combo",
    description:
      "kèm trang trí bàn tiệc cho khách mừng sinh nhật. Đặt bàn trước 3 ngày để nhận ưu đãi.",
  },
];

export default function Offers() {
  return (
    <section
      id="uu-dai"
      aria-label="Ưu đãi và sự kiện Mộc Nướng"
      className="bg-primary text-white py-[var(--spacing-section)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
            Ưu Đãi &amp; Sự Kiện
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
            Đặc Quyền Cho Khách Nhà Mộc
          </h2>
          <p className="text-white/60 max-w-xl mx-auto mt-4 leading-relaxed">
            Mang đến thêm niềm vui cho mỗi bữa tiệc than hoa — những ưu đãi và
            phần quà bất ngờ đang chờ bạn khám phá.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {offers.map((offer) => (
            <article
              key={offer.title}
              className="flex flex-col bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors"
            >
              <span className="self-start px-3 py-1 bg-accent-rust text-white text-[10px] font-bold uppercase tracking-widest rounded-full mb-6">
                {offer.tag}
              </span>
              <h3 className="text-xl font-bold mb-4 leading-tight">{offer.title}</h3>
              <p className="text-white/60 leading-relaxed flex-1">
                <strong className="text-accent-rust font-bold">{offer.highlight}</strong>{" "}
                {offer.description}
              </p>
              <Link
                href="/#booking"
                className="mt-6 inline-flex items-center gap-2 text-accent-rust text-sm font-bold uppercase tracking-widest hover:gap-3 transition-all"
              >
                Nhận ưu đãi
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
