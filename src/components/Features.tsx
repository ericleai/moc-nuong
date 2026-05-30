const features = [
  {
    icon: (
      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
        <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" />
      </svg>
    ),
    title: "Lửa Than Thật",
    description:
      "Sử dụng than trắng (Binchotan) cao cấp cho hương vị thịt nướng sạch, thơm nồng và tinh khiết nhất.",
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23 12l-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82 1.89 3.2L12 21.04l3.4 1.46 1.89-3.2 3.61-.82-.34-3.69L23 12zm-12.91 4.72l-3.8-3.8 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48-7.33 7.34z" />
      </svg>
    ),
    title: "Thịt Tươi Mỗi Ngày",
    description:
      "Từ Wagyu cao cấp đến hải sản cập bến mỗi sáng. Chúng tôi chỉ phục vụ những nguyên liệu loại 1.",
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
        <path d="M2 21.5v-1c0-2 4-3.1 6-3.1s6 1.1 6 3.1v1H2zm6-7.5c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3zm7.8 2.4c1.5.8 2.2 1.8 2.2 3.1v1.5h4v-1c0-1.6-2.2-2.8-6.2-3.6zm-.8-2.4c1.7 0 3-1.3 3-3s-1.3-3-3-3c-.5 0-.9.1-1.3.3.8 1 1.3 2.2 1.3 3.5s-.5 2.5-1.3 3.5c.4.2.8.2 1.3.2zM20.6 8.5l-1.9-.2-.3-1.5 1.3-1.4-.8-1.4-1.7.6-1.1-1.1.6-1.7-1.4-.8-1.4 1.3-1.5-.3-.2-1.9h-1.6l-.2 1.9" />
      </svg>
    ),
    title: "Chất Đêm Sài Gòn",
    description:
      "Không khí náo nhiệt, phóng khoáng và tràn đầy năng lượng, tái hiện trọn vẹn tinh thần nhậu phố thị.",
  },
];

export default function Features() {
  return (
    <section aria-label="Đặc trưng Mộc Nướng" className="py-[var(--spacing-section)] px-5 md:px-16 max-w-[1440px] mx-auto">
      <h2 className="sr-only">Giá Trị Cốt Lõi Của Mộc Nướng</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-outline-variant/30">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="md:px-10 text-center group py-10"
          >
            <div className="mb-8 inline-block p-5 rounded-full bg-surface-container/50 group-hover:bg-accent-rust/10 transition-colors text-accent-rust group-hover:scale-110 transition-transform duration-500">
              {feature.icon}
            </div>
            <h3 className="text-primary mb-4 text-xl font-bold uppercase tracking-tight">
              {feature.title}
            </h3>
            <p className="text-on-surface/60 px-4 leading-relaxed font-light">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
