import type { Metadata } from "next";
import AdminPlaceholder from "@/components/admin/AdminPlaceholder";

export const metadata: Metadata = {
  title: "Admin Categories",
  robots: { index: false, follow: false },
};

export default function AdminCategoriesPage() {
  return (
    <AdminPlaceholder
      title="Kategori undangan"
      description="Area ini akan menjaga struktur kategori acara tetap rapi untuk kebutuhan katalog, SEO, dan pengelompokan template."
      bullets={[
        "Tambah, edit, dan nonaktifkan kategori acara seperti Pernikahan, Aqiqah, dan Wisuda.",
        "Kelola slug kategori untuk route publik dan SEO category page.",
        "Pantau jumlah template aktif pada setiap kategori.",
      ]}
    />
  );
}
