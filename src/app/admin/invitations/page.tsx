import type { Metadata } from "next";
import AdminPlaceholder from "@/components/admin/AdminPlaceholder";

export const metadata: Metadata = {
  title: "Admin Invitations",
  robots: { index: false, follow: false },
};

export default function AdminInvitationsPage() {
  return (
    <AdminPlaceholder
      title="Undangan customer"
      description="Area ini akan dipakai untuk melihat undangan yang sedang dibuat, direview, atau sudah aktif."
      bullets={[
        "Daftar undangan customer beserta slug dan status publish.",
        "Preview hasil undangan sebelum dibagikan ke customer.",
        "Catatan revisi dan riwayat perubahan isi undangan.",
      ]}
    />
  );
}
