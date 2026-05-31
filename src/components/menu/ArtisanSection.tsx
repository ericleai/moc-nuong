import Link from "next/link";
import Image from "next/image";
import { images } from "@/lib/images";

export default function ArtisanSection() {
  return (
    <section
      id="rau"
      aria-label="Nghệ thuật nướng than hoa & rau lẩu Mộc Nướng"
      className="py-[var(--spacing-section)] overflow-hidden bg-surface relative scroll-mt-40"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16 md:gap-20">
          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-12 gap-4 items-start">
              <figure className="relative col-span-7 aspect-[3/4] rounded-3xl shadow-2xl overflow-hidden">
                <Image
                  alt="Rau củ và đồ nướng trên bếp than hoa tự nhiên tại Mộc Nướng"
                  className="object-cover"
                  src={images.charcoalGrill}
                  fill
                  sizes="(max-width: 1024px) 60vw, 30vw"
                />
              </figure>
              <div className="col-span-5 pt-12 space-y-4">
                <figure className="relative aspect-square rounded-3xl shadow-xl overflow-hidden">
                  <Image
                    alt="Than hoa tự nhiên cháy âm ỉ dùng cho nướng tại Mộc"
                    className="object-cover"
                    src={images.charcoalDetail}
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                  />
                </figure>
                <div className="bg-primary p-5 rounded-3xl text-white">
                  <span className="text-accent-rust text-3xl font-serif italic leading-none">
                    &ldquo;
                  </span>
                  <p className="text-sm italic leading-relaxed text-white/80">
                    Than củi tự nhiên từ rừng thưa là linh hồn tạo nên hương vị
                    đặc trưng không thể nhầm lẫn của Mộc.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
              The Artisan Spirit
            </span>
            <h2 className="text-3xl md:text-[40px] lg:text-5xl leading-[1.1] text-primary mb-8 font-bold tracking-tight">
              Nghệ Thuật Từ
              <br />
              Than Hoa &amp; Lửa Ấm
            </h2>
            <div className="space-y-5 text-secondary text-lg max-w-lg leading-relaxed">
              <p>
                Món nướng tại Mộc không đơn thuần là việc làm chín nguyên liệu.
                Đó là sự giao thoa giữa thời gian, nhiệt độ và cảm xúc của người
                đầu bếp đứng bên bếp lửa, cùng những đĩa rau củ và nồi lẩu đậm
                đà.
              </p>
              <p>
                Chúng tôi chỉ sử dụng than hoa tự nhiên được chọn lọc kỹ lưỡng,
                cháy âm ỉ không tạo khói hắc, giúp giữ trọn vẹn vị ngọt nguyên
                bản.
              </p>
            </div>
            <Link
              href="/menu/rau-lau"
              className="mt-10 inline-flex items-center gap-2 bg-primary text-white px-10 py-4 rounded-full text-sm font-semibold hover:bg-accent-rust transition-all shadow-xl shadow-primary/10"
            >
              Khám Phá Rau &amp; Lẩu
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
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
