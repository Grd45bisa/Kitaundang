import styles from "./Why.module.css";

const items = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 14.39 8.84 20.72 9.27 15.86 13.41 17.46 19.58 12 16.27 6.54 19.58 8.14 13.41 3.28 9.27 9.61 8.84 12 3z"/></svg>
    ),
    title: "Desain yang dewasa, bukan kaku",
    desc: "Tipografi serif modern dipadukan dengan komposisi seimbang. Cocok untuk berbagai tema dan jenis acara.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s-8-4.5-8-12A8 8 0 0 1 20 10c0 7.5-8 12-8 12z"/><circle cx="12" cy="10" r="3"/></svg>
    ),
    title: "Lengkap dengan fitur penting",
    desc: "Galeri foto, RSVP digital, peta lokasi, hitung mundur, hingga amplop digital — semua dalam satu link.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
    ),
    title: "Cepat tanpa kompromi",
    desc: "Undangan siap dipakai dalam 1×24 jam setelah data lengkap diterima. Revisi gratis sampai pas.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
    ),
    title: "Admin yang benar-benar membantu",
    desc: "Tim kami siap memandu dari memilih template, mengisi data, sampai membagikan undangan ke ribuan tamu.",
  },
];

export default function Why() {
  return (
    <section id="keunggulan" className={styles.why}>
      <div className="container">
        <div className={styles.grid}>
          <div className="reveal">
            <span className="eyebrow">Kenapa Kita Undang</span>
            <h2 className="heading" style={{ marginTop: 14 }}>
              Dirancang untuk acara yang ingin tampil <em>rapi dan berkesan</em>.
            </h2>
            <p className="lede" style={{ marginTop: 18 }}>
              Bukan sekadar template. Kami menyederhanakan proses pembuatan undangan untuk semua
              jenis acara — tanpa mengorbankan estetika dan kemudahan tamu mengakses informasinya.
            </p>

            <ul className={styles.list} role="list">
              {items.map((item) => (
                <li key={item.title} className={styles.item}>
                  <span className={styles.iconWrap}>{item.icon}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className={`${styles.visual} reveal`} aria-hidden="true">
            <div className={`${styles.stat} ${styles.statTl}`}>
              <div className={styles.num}>500+</div>
              <div className={styles.lab}>Acara terlayani</div>
            </div>
            <div className={`${styles.stat} ${styles.statBr}`}>
              <div className={styles.num}>4.9★</div>
              <div className={styles.lab}>Rating rata-rata</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
