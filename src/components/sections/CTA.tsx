import Link from "next/link";
import styles from "./CTA.module.css";

export default function CTA() {
  return (
    <section className={styles.wrap}>
      <div className="container">
        <div className={`${styles.cta} reveal`}>
          <div>
            <h2 className={styles.heading}>Siap membuat undangan digital untuk acaramu?</h2>
            <p className={styles.desc}>
              Konsultasi gratis tanpa kewajiban memesan. Ceritakan acaramu dan kami bantu pilihkan
              template yang paling sesuai dengan tema dan suasana yang kamu inginkan.
            </p>
          </div>
          <div className={styles.actions}>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimary}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M20.52 3.48A11.78 11.78 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.17 1.6 5.99L0 24l6.18-1.62A11.94 11.94 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.21-3.48-8.52Z"/></svg>
              Mulai via WhatsApp
            </a>
            <Link href="/templates" className={styles.btnOutline}>Lihat Template</Link>
            <span className={styles.note}>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              Balasan rata-rata di bawah 5 menit, jam kerja 08.00–22.00 WIB
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
