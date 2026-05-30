import { images } from "@/lib/images";

export default function ComboSection() {
  return (
    <section
      id="combo"
      aria-label="Combo trứ danh Mộc Nướng"
      className="py-[var(--spacing-section)] px-5 md:px-16 max-w-[1440px] mx-auto scroll-mt-40"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
        <div className="max-w-xl">
          <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.2em] block mb-3">
            Tuyển Chọn Đặc Biệt
          </span>
          <h2 className="text-3xl md:text-[40px] font-bold text-primary leading-tight tracking-tight">
            Combo Trứ Danh
          </h2>
        </div>
        <p className="max-w-sm text-secondary text-base border-l-2 border-accent-rust/20 pl-6">
          Mỗi combo là một chương trong câu chuyện về lửa và nguyên liệu, được
          chúng tôi sắp đặt để mang lại trải nghiệm trọn vẹn nhất.
        </p>
      </div>

      {/* Premium Combo Card */}
      <article className="group relative aspect-[21/9] md:h-[500px] overflow-hidden rounded-3xl bg-primary shadow-2xl">
        <img
          alt="Combo Mộc Biệt Đãi — mâm nướng thịnh soạn gồm thăn bò Wagyu A5 và hải sản tươi sống"
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
          src={images.menuOverviewCombo}
        />
        <div className="card-overlay absolute inset-0 flex items-end p-8 md:p-16">
          <div className="text-white max-w-2xl">
            <span className="inline-block px-3 py-1 bg-accent-rust text-[10px] font-bold uppercase tracking-widest rounded mb-4">
              Premium Choice
            </span>
            <h3 className="text-2xl md:text-[40px] font-bold mb-4 leading-tight">
              Combo Mộc Biệt Đãi
            </h3>
            <p className="text-white/70 text-lg mb-6 line-clamp-2">
              Sự kết hợp hoàn hảo giữa thăn bò Wagyu A5 vân mỡ tuyệt mỹ và
              hải sản cao cấp được đánh bắt trong ngày.
            </p>
            <div className="flex items-center gap-8">
              <strong className="text-2xl md:text-3xl font-bold text-accent-rust">
                1.250.000đ
              </strong>
              <button className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider hover:gap-4 transition-all">
                Xem chi tiết
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
