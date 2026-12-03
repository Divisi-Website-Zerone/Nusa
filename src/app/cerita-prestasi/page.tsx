import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { CtaRow, SplitHead, Wrap } from "@/components/Sections";

export const metadata: Metadata = { title: "Cerita Prestasi — Nusa Cendekia" };

export default function CeritaPrestasiPage() {
  return (
    <Wrap className="pb-4 pt-32 sm:pt-36">
      <SplitHead
        title="Cerita Prestasi"
        desc="Kerja keras dan kebersamaan membuahkan hasil. Setiap capaian — besar maupun kecil — dirayakan bersama."
      />
      <article className="mt-10 overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--surface)]">
        <img src="/images/kegiatan.jpg" alt="Merayakan hasil bersama" className="aspect-[21/9] w-full object-cover" />
        <div className="p-7 sm:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-nusa dark:text-accent">Cerita Unggulan</p>
          <h2 className="mt-3 text-3xl font-medium leading-tight sm:text-4xl">Merayakan Hasil Bersama</h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--muted)]">
            Kerja keras dan kebersamaan membuahkan hasil. Setiap capaian — besar maupun kecil — dirayakan bersama, karena prosesnya dijalani bersama.
          </p>
          <Link href="/prestasi" className="mt-6 inline-flex items-center gap-2 rounded-full bg-nusa px-6 py-3 text-sm font-semibold text-white">
            Lihat daftar prestasinya <IconArrowRight size={16} />
          </Link>
        </div>
      </article>
      <CtaRow title="Lihat daftar prestasinya." desc="Daftar prestasi terbaru dan gambaran raihannya per bidang."
        primary="Halaman Prestasi" primaryHref="/prestasi" secondary="Info SPMB" secondaryHref="/#spmb" />
    </Wrap>
  );
}
