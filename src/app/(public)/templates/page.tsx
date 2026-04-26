import type { Metadata } from "next";
import Link from "next/link";
import styles from "./templates.module.css";

export const metadata: Metadata = {
  title: "Template Undangan Digital",
  description:
    "Koleksi template undangan digital elegan untuk pernikahan, aqiqah, khitan, ulang tahun, wisuda, syukuran, dan berbagai acara lainnya.",
};

const categories = [
  { label: "Semua", slug: "semua" },
  { label: "Pernikahan", slug: "pernikahan" },
  { label: "Aqiqah", slug: "aqiqah" },
  { label: "Khitan", slug: "khitan" },
  { label: "Ulang Tahun", slug: "ulang-tahun" },
  { label: "Wisuda", slug: "wisuda" },
  { label: "Syukuran", slug: "syukuran" },
  { label: "Seminar", slug: "seminar" },
  { label: "Gathering", slug: "gathering" },
];

const templates = [
  { id: 1, name: "Sage Garden", tag: "Pernikahan", badge: "Best Seller", badgeGold: true, theme: "sage", label: "The Wedding of", title: "Bayu & Nadia", date: "28 · 06 · 2026" },
  { id: 2, name: "Linen Cream", tag: "Aqiqah", badge: "Baru", badgeGold: false, theme: "cream", label: "Tasyakuran Aqiqah", title: "Kiran Athaya", date: "15 · 07 · 2026" },
  { id: 3, name: "Stone Ivory", tag: "Wisuda", badge: null, badgeGold: false, theme: "stone", label: "Graduation Day", title: "Arif Nugraha", date: "04 · 05 · 2026" },
  { id: 4, name: "Blush Petal", tag: "Ulang Tahun", badge: "Baru", badgeGold: false, theme: "blush", label: "Birthday Party", title: "Salma, 25 tahun", date: "12 · 08 · 2026" },
  { id: 5, name: "Olive Dusk", tag: "Gathering", badge: null, badgeGold: false, theme: "olive", label: "Family Gathering", title: "Keluarga Besar Santoso", date: "20 · 09 · 2026" },
  { id: 6, name: "Sand Dune", tag: "Khitan", badge: null, badgeGold: false, theme: "sand", label: "Khitan Invitation", title: "Muhammad Rafi", date: "05 · 10 · 2026" },
];

const themeMap: Record<string, string> = {
  sage: "#DDE6DC",
  cream: "#F0E8D8",
  stone: "#E5DDD0",
  blush: "#ECDCD0",
  olive: "#C9D2BD",
  sand: "#EAD9BD",
};

export default function TemplatesPage() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className="container">
          <span className="eyebrow">Koleksi Template</span>
          <h1 className="heading" style={{ marginTop: 16 }}>
            Desain untuk <em>setiap momen</em> yang berharga.
          </h1>
          <p className="lede" style={{ marginTop: 16 }}>
            Pilih dari koleksi template yang dirancang untuk berbagai jenis acara.
            Semua bisa disesuaikan dan siap dalam 1×24 jam.
          </p>
        </div>
      </div>

      <div className="container">
        <div className={styles.filterRow}>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.slug === "semua" ? "/templates" : `/kategori/${cat.slug}`}
              className={styles.filterBtn}
            >
              {cat.label}
            </Link>
          ))}
        </div>

        <div className={styles.grid}>
          {templates.map((t) => (
            <article key={t.id} className={styles.card}>
              <div className={styles.thumb} style={{ background: themeMap[t.theme] ?? "#EFE7DA" }}>
                {t.badge && (
                  <span className={`${styles.badge} ${t.badgeGold ? styles.badgeGold : ""}`}>
                    {t.badge}
                  </span>
                )}
                <span className={styles.frame} />
                <div className={styles.preview}>
                  <span className={styles.previewLabel}>{t.label}</span>
                  <h3 className={styles.previewTitle}>{t.title}</h3>
                  <span className={styles.previewDate}>{t.date}</span>
                </div>
              </div>
              <div className={styles.body}>
                <div>
                  <p className={styles.name}>{t.name}</p>
                  <span className={styles.tag}>{t.tag}</span>
                </div>
                <span className={styles.arrow}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.cta}>
          <p>Tidak menemukan yang cocok? Kami bisa bantu carikan atau buat yang sesuai.</p>
          <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Konsultasi via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
