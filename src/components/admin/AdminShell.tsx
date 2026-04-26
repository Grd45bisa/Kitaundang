import Link from "next/link";
import styles from "./AdminShell.module.css";

const navItems = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/templates", label: "Templates" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/invitations", label: "Invitations" },
  { href: "/admin/categories", label: "Categories" },
];

export default function AdminShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.page}>
      <aside className={styles.sidebar}>
        <div className={styles.brandBlock}>
          <span className={styles.kicker}>Kitaundang Admin</span>
          <h1>Workspace internal untuk template dan pesanan.</h1>
          <p>Versi auth sementara masih dummy dan langsung masuk ke dashboard.</p>
        </div>

        <nav className={styles.nav}>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={styles.navItem}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.sideNote}>
          <strong>Mode saat ini</strong>
          <span>Prototype tanpa database dan tanpa validasi login.</span>
        </div>
      </aside>

      <div className={styles.main}>
        <header className={styles.header}>
          <div>
            <span className={styles.headerEyebrow}>Admin panel</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <div className={styles.headerActions}>
            <Link href="/" className={styles.ghostLink}>
              Lihat website
            </Link>
            <Link href="/admin/login" className={styles.primaryLink}>
              Ganti sesi dummy
            </Link>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
