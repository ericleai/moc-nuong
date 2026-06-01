import Image from "next/image";
import { images } from "@/lib/images";

export default function SocialDining() {
  return (
    <section
      id="story"
      className="bg-surface-container py-[var(--spacing-section)] relative"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-center">
          <div className="relative group">
            <div className="relative h-[360px] md:h-[480px] lg:h-[540px] rounded-3xl overflow-hidden shadow-2xl transition-transform duration-1000 group-hover:scale-[1.02]">
              <Image
                alt="Văn hóa nhậu tại Mộc Nướng"
                className="object-cover"
                src={images.socialDining}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 md:-right-10 w-48 h-48 md:w-56 md:h-56 bg-accent-rust text-white rounded-3xl shadow-2xl flex flex-col items-center justify-center p-6 text-center border-8 border-surface-container z-20 group-hover:rotate-3 transition-transform duration-500">
              <span className="text-5xl md:text-6xl font-bold leading-none mb-2">
                100%
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-80">
                Cảm Xúc
              </span>
            </div>
          </div>

          <div className="md:pl-8">
            <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-6">
              Văn Hóa Nhậu
            </span>
            <h2 className="text-3xl md:text-[40px] lg:text-5xl font-bold text-primary mb-8 leading-tight tracking-tight">
              Vui Như Hội — <br />
              Say Như Tình
            </h2>
            <p className="text-on-surface/70 mb-12 text-lg leading-relaxed font-light">
              Tại Mộc Nướng, nướng không chỉ là ăn. Đó là âm thanh rôm rả của
              những tiếng &ldquo;Một, hai, ba, dô!&rdquo;, là khói than quyện
              trong tiếng cười giòn giã và những tháp bia lạnh sảng khoái bất
              tận.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
              <div className="flex flex-col gap-4">
                <svg
                  className="w-10 h-10 text-accent-rust"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M2 22l14-5-9-9zm12.53-9.47l5.59-5.59a1.25 1.25 0 00-1.77-1.77l-5.59 5.59 1.77 1.77zM16 14h2v5a1 1 0 01-1 1h-2v-4h-2v4H7a1 1 0 01-1-1v-5h2v3h2v-3h2v3h2v-3z" />
                </svg>
                <h3 className="text-lg font-bold text-primary">
                  Tiệc Đoàn Viên
                </h3>
                <p className="text-on-surface/60 text-sm leading-relaxed">
                  Không gian khoáng đạt cho nhóm bạn và gia đình với các set
                  menu nướng tối ưu.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <svg
                  className="w-10 h-10 text-accent-rust"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                </svg>
                <h3 className="text-lg font-bold text-primary">
                  Đêm Nhạc Acoustic
                </h3>
                <p className="text-on-surface/60 text-sm leading-relaxed">
                  Chill mỗi cuối tuần cùng các nghệ sĩ địa phương trong khu
                  vườn xanh mát tràn ngập ánh sáng.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
