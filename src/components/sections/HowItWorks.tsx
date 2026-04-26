import styles from "./HowItWorks.module.css";

const steps = [
  {
    num: "01",
    title: "Pilih Template",
    desc: "Telusuri koleksi kami dan pilih desain yang paling sesuai dengan tema dan jenis acaramu.",
  },
  {
    num: "02",
    title: "Kirim Data",
    desc: "Isi data acara, foto, dan informasi tamu lewat formulir sederhana atau langsung via WhatsApp.",
  },
  {
    num: "03",
    title: "Review & Revisi",
    desc: "Kami kirimkan preview lengkap. Revisi gratis sampai semua detail benar-benar sesuai harapanmu.",
  },
  {
    num: "04",
    title: "Bagikan Link",
    desc: "Link aktif dikirim ke kamu — tinggal sebar ke seluruh tamu lewat WhatsApp, Instagram, atau email.",
  },
];

export default function HowItWorks() {
  return (
    <section id="cara-pesan">
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">Cara Pesan</span>
          <h2 className="heading">Empat langkah sederhana, undangan <em>siap dibagikan</em>.</h2>
          <p className="lede">Dari pertama chat sampai link aktif, prosesnya kami jaga tetap mudah dan transparan.</p>
        </div>

        <ol className={styles.steps}>
          {steps.map((step) => (
            <li key={step.num} className={`${styles.step} reveal`}>
              <span className={styles.num}>{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
