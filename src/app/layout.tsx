import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer, { SpmbSection } from "@/components/Footer";
import { SiteEffects } from "@/components/helpers";

export const metadata: Metadata = {
  title: "Sekolah Nusa Cendekia — Tumbuh Berani. Belajar Bermakna.",
  description: "Sekolah Nusa Cendekia — mendidik dengan hati sejak 1998. Tumbuh berani, belajar bermakna.",
};

// Tema awal: selalu TERANG (tidak ikut preferensi sistem); pilihan tersimpan di localStorage.
const themeInit = `try{var t=localStorage.getItem('nusa-theme');document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light')}catch(e){document.documentElement.setAttribute('data-theme','light')}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <SpmbSection />
        <Footer />
        <SiteEffects />
      </body>
    </html>
  );
}
