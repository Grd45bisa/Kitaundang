import styles from "./Testimonials.module.css";

const testimonials = [
  {
    quote: "Prosesnya jauh lebih cepat dari yang saya bayangkan. Admin sangat sabar saat kami minta revisi font dan warna — hasil akhirnya benar-benar terasa personal, bukan template biasa.",
    name: "Rizki & Aulia",
    meta: "Pernikahan · Bandung, September 2026",
    initials: "RA",
  },
  {
    quote: "Buat undangan aqiqah anak kami di sini dan hasilnya luar biasa. Saya awam soal teknologi, tapi tim Kita Undang memandu semuanya sampai link tersebar ke seluruh keluarga besar.",
    name: "Dina & Hendra",
    meta: "Aqiqah · Yogyakarta, Juli 2026",
    initials: "DH",
  },
  {
    quote: "Pakai Kita Undang untuk undangan wisuda saya. Desainnya elegan, RSVP-nya praktis, dan banyak tamu yang terkejut karena tampilannya tidak terasa seperti template gratisan.",
    name: "Arif Fauzan",
    meta: "Wisuda · Surabaya, Mei 2026",
    initials: "AF",
  },
];

export default function Testimonials() {
  return (
    <section id="testimoni" className={styles.section}>
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">Testimoni</span>
          <h2 className="heading">Cerita dari mereka yang sudah <em>mempercayakan acaranya</em>.</h2>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t) => (
            <article key={t.name} className={`${styles.card} reveal`}>
              <div className={styles.stars} aria-hidden="true">★★★★★</div>
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.meta}>
                <span className={styles.avatar}>{t.initials}</span>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.loc}>{t.meta}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
