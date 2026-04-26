"use client";

import { useState } from "react";
import styles from "./FAQ.module.css";

const faqs = [
  {
    q: "Saya tidak terlalu paham teknologi, apakah tetap bisa pesan?",
    a: "Tentu bisa. Apapun jenis acaramu, kamu cukup kirim data dan foto melalui WhatsApp — sisanya kami yang menyiapkan. Tim admin akan memandu setiap langkah sampai link undangan siap dibagikan.",
  },
  {
    q: "Berapa lama proses pengerjaannya?",
    a: "Pengerjaan standar 1×24 jam setelah seluruh data dan foto kami terima lengkap. Untuk kebutuhan mendesak, tersedia opsi same-day delivery dengan konfirmasi terlebih dahulu.",
  },
  {
    q: "Apakah saya bisa melakukan revisi?",
    a: "Bisa dan gratis. Kami tidak membatasi jumlah revisi untuk teks, foto, jadwal, dan detail acara selama undangan belum dipublikasikan ke tamu.",
  },
  {
    q: "Bagaimana cara membagikan undangan ke tamu?",
    a: "Setelah jadi, kamu menerima satu link unik yang bisa langsung dibagikan via WhatsApp, Instagram, email, atau platform lain. Tersedia juga fitur personalisasi nama tamu pada link.",
  },
  {
    q: "Metode pembayaran apa saja yang tersedia?",
    a: "Kami menerima transfer bank (BCA, BRI, Mandiri, BNI), e-wallet (GoPay, OVO, DANA, ShopeePay), serta QRIS. Bukti pembayaran cukup dikirim via WhatsApp untuk konfirmasi cepat.",
  },
  {
    q: "Apakah link undangan akan tetap aktif setelah acara?",
    a: "Ya. Link akan tetap aktif minimal 1 tahun setelah tanggal acara, sehingga tamu masih bisa mengakses kenangan dan ucapan setelah hari acara selesai.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq">
      <div className="container">
        <div className={styles.grid}>
          <aside className={`${styles.aside} reveal`}>
            <span className="eyebrow">Pertanyaan</span>
            <h2 className="heading">Hal yang sering <em>ditanyakan</em>.</h2>
            <p className="lede">Tidak menemukan jawabannya di sini? Tim kami siap membantu lewat WhatsApp.</p>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{ marginTop: 10, alignSelf: "flex-start" }}
            >
              Tanya via WhatsApp
            </a>
          </aside>

          <div className={`${styles.list} reveal`}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`${styles.item} ${open === i ? styles.itemOpen : ""}`}
              >
                <button
                  className={styles.question}
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span>{faq.q}</span>
                  <span className={styles.plus} aria-hidden="true" />
                </button>
                <div className={styles.answer}>
                  <div className={styles.answerInner}>{faq.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
