import Link from "next/link";
import Image from "next/image";
import { images } from "@/lib/images";

const beefList = [
  {
    name: "Ba Chỉ Bò Mỹ",
    price: "245k",
    description: "Vân mỡ đều, thịt mềm tan, nướng cháy cạnh thơm nồng nàn.",
    image: images.menuOverviewBeefBelly,
  },
  {
    name: "Thăn Vai Bò Úc",
    price: "320k",
    description:
      "Thớ thịt chắc, ngọt đậm, được phục vụ kèm sốt chấm thảo mộc đặc trưng.",
    image: images.menuOverviewBeefShoulder,
  },
  {
    name: "Wagyu Striploin",
    price: "850k",
    description:
      "Thịt thăn ngoại Wagyu với vân mỡ cẩm thạch hoàn hảo, đỉnh cao nướng than.",
    image: images.menuOverviewWagyuStriploin,
  },
];

export default function BeefOverview() {
  return (
    <section
      id="bo"
      aria-label="Bò nướng thượng hạng Mộc Nướng"
      className="py-[var(--spacing-section)] bg-primary text-white overflow-hidden scroll-mt-40"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        <div className="text-center mb-16 md:mb-20">
          <span className="text-accent-rust text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">
            The Grill Master&apos;s Selection
          </span>
          <h2 className="text-3xl md:text-[40px] font-bold leading-tight">
            Bò Nướng Thượng Hạng
          </h2>
        </div>

        <div className="grid grid-cols-12 gap-6 lg:gap-8">
          {/* Featured beef card */}
          <article className="col-span-12 lg:col-span-7">
            <div className="group relative rounded-3xl overflow-hidden aspect-[16/10] bg-black/20">
              <Image
                alt="Sườn Bò Mỹ Than Hoa — dẻ sườn dày thịt tẩm sốt Mộc, nướng chậm trên than hoa"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                src={images.menuOverviewBeefRibs}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent p-8 md:p-10 flex flex-col justify-end">
                <div className="flex justify-between items-end gap-4">
                  <div>
                    <h3 className="text-2xl md:text-[24px] font-bold mb-2">
                      Sườn Bò Mỹ Than Hoa
                    </h3>
                    <p className="text-white/60 text-sm md:text-base max-w-md">
                      Dẻ sườn dày thịt, tẩm ướp sốt Mộc độc quyền, nướng chậm
                      trên than hoa để giữ trọn vị ngọt.
                    </p>
                  </div>
                  <strong className="text-2xl font-bold text-accent-rust pb-1 shrink-0">
                    480k
                  </strong>
                </div>
              </div>
            </div>
          </article>

          {/* Beef list */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
            {beefList.map((item) => (
              <article
                key={item.name}
                className="flex gap-5 md:gap-6 bg-white/5 p-5 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors group"
              >
                <figure className="relative w-28 h-28 md:w-32 md:h-32 rounded-2xl overflow-hidden shrink-0">
                  <Image
                    alt={`${item.name} — ${item.description}`}
                    className="object-cover group-hover:scale-110 transition-transform"
                    src={item.image}
                    fill
                    sizes="128px"
                  />
                </figure>
                <div className="flex flex-col justify-center grow">
                  <div className="flex justify-between items-center mb-1 gap-2">
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <strong className="text-accent-rust font-bold shrink-0">
                      {item.price}
                    </strong>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 md:mt-16 flex justify-center">
          <Link
            href="/menu/bo-thuong-hang"
            className="inline-flex items-center gap-2 border border-white/30 text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-white hover:text-primary transition-all"
          >
            Xem Tất Cả Món Bò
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
    </section>
  );
}
