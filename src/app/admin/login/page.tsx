import Link from "next/link";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Admin Login",
  description: "Login sementara untuk area admin Kitaundang.",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <span className={styles.eyebrow}>Mode Prototype</span>
        <h1>Login admin sementara dibuat super singkat.</h1>
        <p>
          Karena kita belum fokus ke database dan validasi user, tombol login di bawah ini
          langsung membawa kamu ke dashboard admin tanpa isi email atau password.
        </p>

        <div className={styles.actions}>
          <Link href="/admin" className={styles.primary}>
            Masuk ke dashboard
          </Link>
          <Link href="/" className={styles.secondary}>
            Kembali ke website
          </Link>
        </div>

        <div className={styles.note}>
          Nanti saat backend siap, halaman ini bisa diganti jadi auth sungguhan tanpa perlu
          ubah struktur dashboard.
        </div>
      </section>
    </main>
  );
}
