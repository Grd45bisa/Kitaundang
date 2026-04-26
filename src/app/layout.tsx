import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kitaundang.my.id"),
  title: {
    default: "Kitaundang — Undangan Digital Elegan untuk Berbagai Acara",
    template: "%s | Kitaundang",
  },
  description:
    "Undangan digital elegan untuk pernikahan, ulang tahun, aqiqah, khitan, wisuda, syukuran, dan berbagai acara spesial lainnya. Desain premium, proses cepat, bagikan dengan satu link.",
  keywords: [
    "undangan digital",
    "undangan digital pernikahan",
    "undangan digital aqiqah",
    "undangan digital ulang tahun",
    "undangan digital wisuda",
    "jasa undangan digital",
    "undangan online",
    "kitaundang",
  ],
  authors: [{ name: "Kitaundang" }],
  creator: "Kitaundang",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://kitaundang.my.id",
    siteName: "Kitaundang",
    title: "Kitaundang — Undangan Digital untuk Berbagai Acara",
    description:
      "Platform undangan digital universal. Elegan, cepat, mudah dibagikan untuk semua jenis acara.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kitaundang — Undangan Digital untuk Berbagai Acara",
    description: "Desain elegan, link siap sebar, support admin responsif.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${manrope.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
