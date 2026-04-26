import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";

const categories = [
  { label: "Pernikahan", slug: "pernikahan" },
  { label: "Aqiqah", slug: "aqiqah" },
  { label: "Khitan", slug: "khitan" },
  { label: "Ulang Tahun", slug: "ulang-tahun" },
  { label: "Wisuda", slug: "wisuda" },
  { label: "Syukuran", slug: "syukuran" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link href="/" className={styles.brandLink}>
              <span className={styles.brandMark}>
                <Image src="/logos/logo-transparan-putih.png" alt="" width={28} height={28} />
              </span>
              Kita Undang
            </Link>
            <p className={styles.about}>
              Platform undangan digital untuk berbagai acara — pernikahan, aqiqah, wisuda,
              ulang tahun, dan lainnya. Fokus pada desain elegan dan pengalaman tamu yang mudah.
              Berbasis di Bandung, melayani seluruh Indonesia.
            </p>
            <div className={styles.socials} aria-label="Sosial media">
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.5" y2="6.5"/></svg>
              </a>
              <a href="#" aria-label="TikTok">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.5 6.5a5.5 5.5 0 0 1-3.5-1.3v8a6 6 0 1 1-6-6c.34 0 .67.03 1 .1v3.13a3 3 0 1 0 2 2.82V2h3a5.5 5.5 0 0 0 3.5 4.5z"/></svg>
              </a>
              <a href="https://wa.me/6281234567890" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.52 3.48A11.78 11.78 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.17 1.6 5.99L0 24l6.18-1.62A11.94 11.94 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.21-3.48-8.52Z"/></svg>
              </a>
            </div>
          </div>

          <div className={styles.col}>
            <h4>Jelajahi</h4>
            <ul>
              <li><Link href="/templates">Template</Link></li>
              <li><Link href="/#keunggulan">Keunggulan</Link></li>
              <li><Link href="/#cara-pesan">Cara Pesan</Link></li>
              <li><Link href="/#testimoni">Testimoni</Link></li>
              <li><Link href="/#faq">FAQ</Link></li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4>Kategori</h4>
            <ul>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/kategori/${c.slug}`}>{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h4>Hubungi</h4>
            <ul>
              <li><a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">WhatsApp Admin</a></li>
              <li><a href="mailto:halo@kitaundang.my.id">halo@kitaundang.my.id</a></li>
              <li>Senin – Sabtu</li>
              <li>08.00 – 22.00 WIB</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Kita Undang. Dibuat dengan teliti di Bandung.</span>
          <div className={styles.bottomLinks}>
            <a href="#">Syarat &amp; Ketentuan</a>
            <a href="#">Kebijakan Privasi</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
