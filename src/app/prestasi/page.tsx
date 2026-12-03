import type { Metadata } from "next";
import { IconArrowUpRight, IconTrophy } from "@tabler/icons-react";
import PrestasiChart from "@/components/PrestasiChart";
import { CtaRow, Wrap } from "@/components/Sections";
import { PRESTASI_PLACEHOLDER, RAIHAN } from "@/data/site";

export const metadata: Metadata = { title: "Prestasi — Nusa Cendekia" };

const CAT_IMG: Record<string, string> = {
  "Akademik & Sains": "/images/sains.jpg",
  "Seni & Musik": "/images/program-card.jpg",
  Olahraga: "/images/kegiatan.jpg",
  "Karakter & Kepemimpinan": "/images/kolaboratif.jpg",
};

const TOTAL = RAIHAN.reduce((a, r) => a + r.value, 0);

export default function PrestasiPage() {
  return (
    <Wrap className="pb-4 pt-32 sm:pt-36">
      {/* Hero modern: judul besar + foto lebar dengan kartu statistik kaca */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-nusa dark:text-accent">
            <IconTrophy size={14} /> Prestasi
          </span>
          <h1 className="mt-5 text-[clamp(42px,7vw,96px)] font-medium leading-[0.98]">Prestasi<br />Siswa</h1>
        </div>
        <p className="max-w-[460px] text-base leading-relaxed text-[var(--muted)] lg:pb-3">
          Halaman ini khusus mengumpulkan raihan mereka: daftar prestasi terbaru dan gambaran raihannya per bidang.
        </p>
      </div>

      <figure className="group relative mt-10 overflow-hidden rounded-[32px] lg:mt-14 lg:rounded-[48px]">
        <img src="/images/kegiatan.jpg" alt="Prestasi siswa Nusa Cendekia" className="aspect-[4/3] w-full object-cover transition duration-1000 group-hover:scale-[1.03] sm:aspect-[16/9] lg:aspect-[21/9]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050D1D]/80 via-[#050D1D]/10 to-transparent" />
        <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5 text-white sm:p-8 lg:flex-row lg:items-end lg:justify-between">
          <span className="max-w-md rounded-3xl border border-white/25 bg-white/15 px-4 py-2.5 text-sm font-medium leading-snug backdrop-blur-md">
            Setiap capaian dirayakan bersama, karena prosesnya pun dijalani bersama.
          </span>
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {[
              { n: String(TOTAL), l: "Total raihan" },
              { n: String(RAIHAN.length), l: "Bidang prestasi" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-xl sm:min-w-[140px] sm:px-5">
                <p className="text-2xl font-medium leading-none sm:text-4xl">{s.n}</p>
                <p className="mt-1.5 text-[11px] leading-tight text-white/75 sm:text-xs">{s.l}</p>
              </div>
            ))}
          </div>
        </figcaption>
      </figure>

      <div className="mt-6"><PrestasiChart /></div>

      <section className="mt-20">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2 className="text-[clamp(32px,4.4vw,60px)] font-medium leading-[1.05]">Prestasi terbaru</h2>
          <p className="max-w-md text-[15px] leading-relaxed text-[var(--muted)]">Raihan terbaru siswa Nusa Cendekia di berbagai bidang.</p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {PRESTASI_PLACEHOLDER.map((p, i) => (
            <article key={i} className="group relative min-h-[360px] overflow-hidden rounded-[28px] bg-nusa">
              <img src={CAT_IMG[p.category] ?? "/images/sains.jpg"} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050D1D]/90 via-[#050D1D]/35 to-[#050D1D]/5" />
              <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-semibold tracking-wider text-white backdrop-blur-md">{p.category}</span>
              <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/15 text-xs font-semibold text-white backdrop-blur-md">{String(i + 1).padStart(2, "0")}</span>
              <div className="absolute inset-x-3 bottom-3 rounded-[22px] border border-white/20 bg-white/10 p-5 text-white backdrop-blur-xl">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-medium leading-snug">Nama Siswa</h3>
                    <p className="mt-1 text-sm text-white/80">Raihan Prestasi</p>
                    <p className="mt-3 text-xs text-white/60">Tingkat · Tahun</p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-nusa transition group-hover:rotate-45"><IconArrowUpRight size={18} /></span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaRow title="Mulai langkah hebatmu di sini." desc="Penerimaan Siswa Baru Tahun Ajaran 2026/2027 sudah dibuka."
        primary="Info SPMB" primaryHref="/#spmb" secondary="Cerita Prestasi" secondaryHref="/cerita-prestasi" />
    </Wrap>
  );
}
