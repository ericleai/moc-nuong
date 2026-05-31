// Render JSON-LD structured data. Dùng cho Schema.org (Restaurant, BreadcrumbList...).
type JsonLdProps = {
  data: Record<string, unknown>;
};

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // Dữ liệu schema tĩnh, không có input người dùng → an toàn.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
