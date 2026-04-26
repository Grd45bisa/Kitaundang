import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { categoryData } from "@/lib/seo/categories";
import styles from "./kategori.module.css";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return Object.keys(categoryData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = categoryData[slug];
  if (!cat) return {};
  return {
    title: `Undangan Digital ${cat.label}`,
    description: cat.metaDesc,
  };
}

export default async function KategoriPage({ params }: Props) {
  const { slug } = await params;
  const cat = categoryData[slug];
  if (!cat) notFound();

  const otherCategories = Object.entries(categoryData).filter(([s]) => s !== slug);

  return (
    <div className={styles.page}>
      <div className={styles.header} style={{ background: cat.color }}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span>/</span>
            <Link href="/templates">Template</Link>
            <span>/</span>
            <span>{cat.label}</span>
          </nav>
          <span className="eyebrow">Kategori Undangan</span>
          <h1 className="heading" style={{ marginTop: 14 }}>
            Undangan Digital <em>{cat.label}</em>
          </h1>
          <p className="lede" style={{ marginTop: 16, maxWidth: "56ch" }}>
            {cat.description}
          </p>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ marginTop: 28 }}
          >
            Konsultasi via WhatsApp
          </a>
        </div>
      </div>

      <div className="container">
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 16l4.586-4.586a2 2 0 0 1 2.828 0L16 16m-2-2 1.586-1.586a2 2 0 0 1 2.828 0L20 14m-6-6h.01M6 20h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"/></svg>
          </div>
          <h2>Template {cat.label} segera hadir</h2>
          <p>
            Kami sedang menyiapkan koleksi template undangan {cat.label.toLowerCase()} yang elegan.
            Hubungi kami untuk konsultasi atau melihat preview template yang tersedia.
          </p>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Tanya Template via WhatsApp
          </a>
        </div>

        <div className={styles.otherSection}>
          <h2 className={styles.otherTitle}>Kategori undangan lainnya</h2>
          <div className={styles.otherGrid}>
            {otherCategories.slice(0, 6).map(([s, c]) => (
              <Link key={s} href={`/kategori/${s}`} className={styles.otherCard} style={{ background: c.color }}>
                <span className={styles.otherLabel}>{c.label}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
