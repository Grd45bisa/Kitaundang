"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Templates.module.css";

const categories = ["Pernikahan", "Aqiqah", "Khitan", "Ulang Tahun", "Wisuda", "Syukuran"];

const templateCards = [
  {
    id: 1,
    name: "Sage Garden",
    tag: "Pernikahan • Minimalis",
    badge: "Best Seller",
    badgeGold: true,
    theme: "sage",
    label: "The Wedding of",
    title: "Bayu & Nadia",
    date: "28 · 06 · 2026",
    category: "Pernikahan",
  },
  {
    id: 2,
    name: "Linen Cream",
    tag: "Aqiqah • Khitan • Syukuran",
    badge: "Baru",
    badgeGold: false,
    theme: "cream",
    label: "Tasyakuran Aqiqah",
    title: "Kiran Athaya",
    date: "15 · 07 · 2026",
    category: "Aqiqah",
  },
  {
    id: 3,
    name: "Stone Ivory",
    tag: "Wisuda • Ulang Tahun • Gathering",
    badge: null,
    badgeGold: false,
    theme: "stone",
    label: "Graduation Day",
    title: "Arif Nugraha",
    date: "04 · 05 · 2026",
    category: "Wisuda",
  },
];

export default function Templates() {
  const [active, setActive] = useState("Pernikahan");

  return (
    <section id="template">
      <div className="container">
        <div className={styles.head}>
          <div className={styles.headLeft}>
            <span className="eyebrow">Pilihan Template</span>
            <h2 className="heading">Koleksi <em>desain pilihan</em> untuk berbagai momen spesial.</h2>
            <p className="lede">
              Setiap template dirancang dengan tipografi yang matang dan komposisi yang seimbang —
              fleksibel untuk berbagai kategori acara dan mudah disesuaikan dengan seleramu.
            </p>
          </div>
          <div className={styles.tabs} role="tablist" aria-label="Filter kategori">
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={active === cat}
                className={active === cat ? styles.tabActive : styles.tab}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          {templateCards.map((card) => (
            <article key={card.id} className={`${styles.card} reveal`}>
              <div className={`${styles.thumb} ${styles[`thumb${card.theme.charAt(0).toUpperCase() + card.theme.slice(1)}`]}`}>
                {card.badge && (
                  <span className={`${styles.badge} ${card.badgeGold ? styles.badgeGold : ""}`}>
                    {card.badge}
                  </span>
                )}
                <span className={styles.frame} />
                <div className={styles.preview}>
                  <span className={styles.previewLabel}>{card.label}</span>
                  <h4 className={styles.previewTitle}>{card.title}</h4>
                  <span className={styles.previewDate}>{card.date}</span>
                </div>
              </div>
              <div className={styles.body}>
                <div>
                  <h3 className={styles.bodyName}>{card.name}</h3>
                  <span className={styles.bodyTag}>{card.tag}</span>
                </div>
                <span className={styles.arrow}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.footer}>
          <Link href="/templates" className="btn btn-outline">
            Lihat Semua Template
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
