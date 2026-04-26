"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/templates", label: "Template" },
  { href: "/#keunggulan", label: "Keunggulan" },
  { href: "/#cara-pesan", label: "Cara Pesan" },
  { href: "/#testimoni", label: "Testimoni" },
  { href: "/#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`} id="nav">
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="Kita Undang" onClick={close}>
          <span className={styles.brandMark}>
            <Image src="/logos/logo-transparan-putih.png" alt="" width={44} height={44} className={styles.brandImg} />
          </span>
          Kita Undang
        </Link>

        <nav className={styles.navLinks} aria-label="Navigasi utama">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname === link.href ? styles.active : ""}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.navActions}>
          <Link href="/templates" className="btn btn-ghost btn-sm">Lihat Template</Link>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            Chat WhatsApp
          </a>
          <button
            className={`${styles.toggle} ${menuOpen ? styles.toggleOpen : ""}`}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            aria-controls="mobileMenu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>
            </svg>
          </button>
        </div>
      </div>

      <div
        id="mobileMenu"
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ""}`}
        role="dialog"
        aria-label="Menu"
        aria-hidden={!menuOpen}
      >
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} onClick={close}>
            {link.label}
          </Link>
        ))}
        <a
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          className={`btn btn-primary ${styles.mobileCta}`}
          onClick={close}
        >
          Chat WhatsApp
        </a>
      </div>
    </header>
  );
}
