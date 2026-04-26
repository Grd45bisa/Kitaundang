import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Templates from "@/components/sections/Templates";
import Why from "@/components/sections/Why";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Kitaundang — Undangan Digital Elegan untuk Berbagai Acara",
  description:
    "Platform undangan digital untuk pernikahan, aqiqah, khitan, ulang tahun, wisuda, syukuran, dan berbagai acara spesial. Desain premium, proses cepat, bagikan dengan satu link.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Templates />
      <Why />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
