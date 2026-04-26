import type { Metadata } from "next";
import AdminPlaceholder from "@/components/admin/AdminPlaceholder";

export const metadata: Metadata = {
  title: "Admin Templates",
  robots: { index: false, follow: false },
};

export default function AdminTemplatesPage() {
  return (
    <AdminPlaceholder
      title="Manajemen template"
      description="Area ini nantinya dipakai untuk mengelola template katalog publik dan template dasar untuk customer."
      bullets={[
        "Daftar semua template dengan filter kategori dan status publish.",
        "Form tambah template baru beserta thumbnail, preview, dan slug.",
        "Area untuk simpan HTML/CSS/JS template jika masih dibutuhkan.",
      ]}
    />
  );
}
