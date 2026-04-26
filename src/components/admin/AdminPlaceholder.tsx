import AdminShell from "./AdminShell";
import styles from "./AdminPlaceholder.module.css";

export default function AdminPlaceholder({
  title,
  description,
  bullets,
}: {
  title: string;
  description: string;
  bullets: string[];
}) {
  return (
    <AdminShell title={title} description={description}>
      <section className={styles.panel}>
        <span className={styles.eyebrow}>Tahap berikutnya</span>
        <h3>Halaman ini sudah disiapkan sebagai pondasi.</h3>
        <p>
          Untuk sementara isinya masih placeholder yang rapi, supaya alur admin sudah terasa
          utuh walau database dan CRUD belum dipasang.
        </p>
        <ul className={styles.list}>
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </section>
    </AdminShell>
  );
}
