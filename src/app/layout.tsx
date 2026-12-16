import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import FloatingAiBot from "@/components/FloatingAiBot";

export const metadata: Metadata = {
  title: "CLOSER.IQ PRO | Autonomous Deal Intelligence with Hindsight Memory",
  description:
    "Enterprise Deal Intelligence Agent powered by Vectorize Hindsight, Groq 120B, React Bits UI, Vanta WebGL, GSAP, and Lenis smooth scroll.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#05070B] text-slate-100 selection:bg-indigo-500/30">
        <SmoothScroll />
        {children}
        <FloatingAiBot />
      </body>
    </html>
  );
}
