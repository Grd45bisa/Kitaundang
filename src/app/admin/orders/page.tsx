import type { Metadata } from "next";
import AdminPlaceholder from "@/components/admin/AdminPlaceholder";

export const metadata: Metadata = {
  title: "Admin Orders",
  robots: { index: false, follow: false },
};

export default function AdminOrdersPage() {
  return (
    <AdminPlaceholder
      title="Manajemen order"
      description="Area ini akan menjadi pusat monitoring semua pesanan yang masuk dari customer Kitaundang."
      bullets={[
        "Tabel order lengkap dengan filter status, kategori acara, dan tanggal masuk.",
        "Detail order untuk data customer, template pilihan, catatan revisi, dan deadline.",
        "Pipeline kerja dari order masuk sampai published.",
      ]}
    />
  );
}
