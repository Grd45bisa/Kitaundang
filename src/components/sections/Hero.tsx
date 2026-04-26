"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = visualRef.current;
    if (!el) return;
    const timer = setTimeout(() => el.classList.add(styles.visible), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className="reveal visible">
          <span className="eyebrow">Undangan Digital untuk Berbagai Acara</span>
          <h1 className={styles.h1}>
            Buat undangan digital yang <em>elegan</em>, cepat, dan mudah dibagikan.
          </h1>
          <p className={`lede ${styles.lede}`}>
            Cocok untuk pernikahan, ulang tahun, aqiqah, khitan, wisuda, syukuran, dan berbagai
            acara spesial lainnya. Cukup satu link untuk semua tamu — tanpa cetak, tanpa repot,
            tetap berkesan.
          </p>

          <div className={styles.actions}>
            <Link href="/templates" className="btn btn-primary">
              Lihat Template
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
            </Link>
            <a href="https://wa.me/6281234567890" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              <svg className="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M20.52 3.48A11.78 11.78 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.17 1.6 5.99L0 24l6.18-1.62A11.94 11.94 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.21-3.48-8.52ZM12 22a9.94 9.94 0 0 1-5.06-1.38l-.36-.21-3.67.96.98-3.58-.24-.37A9.95 9.95 0 1 1 22 12c0 5.52-4.48 10-10 10Zm5.46-7.45c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.34.22-.64.07a8.13 8.13 0 0 1-2.4-1.48 8.94 8.94 0 0 1-1.66-2.06c-.17-.3 0-.46.13-.61.13-.13.3-.34.45-.5.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.1 4.5.71.3 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.34Z"/></svg>
              Chat WhatsApp
            </a>
          </div>

          <div className={styles.meta}>
            <div className={styles.avatars} aria-hidden="true">
              <span>RA</span><span>BN</span><span>GM</span><span>+</span>
            </div>
            <div>
              <div className={styles.stars} aria-hidden="true">★★★★★</div>
              <p className={styles.metaText}><strong>500+ acara</strong> telah menggunakan layanan kami</p>
            </div>
          </div>
        </div>

        <div className={styles.visual} ref={visualRef} aria-hidden="true">
          <div className={styles.phone}>
            <span className={styles.notch} />
            <div className={styles.screen}>
              <div className={styles.cover}>
                <Image
                  src="/images/hero/contoh1.png"
                  alt="Contoh undangan digital Kitaundang"
                  fill
                  sizes="(max-width: 540px) 238px, 280px"
                  className={styles.coverImg}
                  priority
                />
              </div>
              <a className={styles.foot} href="https://kitaundang.my.id" target="_blank" rel="noopener noreferrer">
                <span>kitaundang.my.id/ardyo-nadya</span>
                <span className={styles.pill}>Buka</span>
              </a>
            </div>
          </div>

          <div className={`${styles.floatCard} ${styles.top}`}>
            <span className={styles.dot}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            </span>
            <div>
              <div className={styles.label}>Status</div>
              <div className={styles.value}>Link aktif</div>
            </div>
          </div>

          <div className={`${styles.floatCard} ${styles.bottom}`}>
            <span className={styles.dot}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
            </span>
            <div>
              <div className={styles.label}>RSVP</div>
              <div className={styles.value}>214 hadir</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
