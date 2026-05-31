import type { MetadataRoute } from "next";

const BASE_URL = "https://mocnuong.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/menu", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/menu/bo-thuong-hang", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/menu/heo-ga", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/menu/hai-san", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/menu/rau-lau", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/cau-chuyen", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/chi-nhanh", priority: 0.7, changeFrequency: "monthly" as const },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
