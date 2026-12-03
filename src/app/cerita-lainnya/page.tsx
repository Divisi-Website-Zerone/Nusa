import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { CtaRow, SplitHead, Wrap } from "@/components/Sections";
import { STORIES } from "@/data/site";

export const metadata: Metadata = { title: "Cerita Lainnya — Nusa Cendekia" };

export default function CeritaLainnyaPage() {
  const [featured, ...rest] = STORIES;
  const duo = rest.slice(0, 2);
  const rows = rest.slice(2);

  return (
    <Wrap className="pb-4 pt-32 sm:pt-36">
      <SplitHead
        title="Cerita Lainnya"
        desc="Potret keseharian di sekolah: eksperimen di laboratorium, harmoni di aula musik, diskusi yang hidup di kelas, sampai tawa di lapangan. Inilah cerita-cerita kecil tempat anak bertumbuh."
      />

      {/* Blok unggulan 1-3 — panel putih seperti card 4-5 */}
      <div className="mt-12">
        <div className="flex items-center gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-nusa dark:text-accent">Cerita Unggulan</p>
          <span className="h-px flex-1 bg-[var(--line)]" />
        </div>

        <article className="mt-6 overflow-hidden rounded-[20px] border border-[#D9E5F3] bg-white dark:border-white/10 dark:bg-[#123A75]">
          <img src={featured.img} alt={featured.title} className="aspect-[21/9] w-full object-cover" />
          <div className="p-6 sm:p-8">
            <p className="text-xs font-medium text-nusa dark:text-accent"><span className="font-semibold">{featured.no}</span> · {featured.cat}</p>
            <h2 className="mt-3 text-2xl font-medium leading-tight text-[#0E1B30] dark:text-white sm:text-3xl">{featured.title}</h2>
            <Link href="/cerita-lainnya" className="mt-5 inline-flex items-center gap-2 rounded-full bg-nusa px-5 py-2.5 text-sm font-semibold text-white">Baca Cerita <IconArrowRight size={15} /></Link>
          </div>
        </article>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {duo.map((s) => (
            <article key={s.no} className="overflow-hidden rounded-[20px] border border-[#D9E5F3] bg-white dark:border-white/10 dark:bg-[#123A75]">
              <img src={s.img} alt={s.title} className="aspect-[16/10] w-full object-cover" />
              <div className="p-6">
                <p className="text-xs font-medium text-nusa dark:text-accent"><span className="font-semibold">{s.no}</span> · {s.cat}</p>
                <h3 className="mt-2.5 text-xl font-medium leading-tight text-[#0E1B30] dark:text-white">{s.title}</h3>
                <Link href="/cerita-lainnya" className="mt-4 inline-flex items-center gap-2 rounded-full bg-nusa px-5 py-2.5 text-sm font-semibold text-white">Baca Cerita <IconArrowRight size={15} /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Card 4-5 — baris lebar bergantian arah */}
      <div className="mt-14 space-y-6 border-t border-[var(--line)] pt-10">
        {rows.map((s, i) => (
          <article key={s.no} className="grid overflow-hidden rounded-[20px] border border-[#D9E5F3] bg-white dark:border-white/10 dark:bg-[#123A75] md:grid-cols-2">
            <img src={s.img} alt={s.title} className={`aspect-[16/10] w-full object-cover md:aspect-auto md:h-full ${i % 2 === 1 ? "md:order-2" : ""}`} />
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <p className="text-xs font-medium text-nusa dark:text-accent"><span className="font-semibold">{s.no}</span> · {s.cat}</p>
              <h3 className="mt-2.5 text-2xl font-medium leading-tight text-[#0E1B30] dark:text-white">{s.title}</h3>
              <Link href="/cerita-lainnya" className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-nusa px-5 py-2.5 text-sm font-semibold text-white">Baca Cerita <IconArrowRight size={15} /></Link>
            </div>
          </article>
        ))}
      </div>

      <CtaRow title="Punya cerita berikutnya bersama kami?" desc="Penerimaan Siswa Baru Tahun Ajaran 2026/2027 sudah dibuka."
        primary="Info SPMB" primaryHref="/#spmb" secondary="Cerita Alumni" secondaryHref="/cerita-alumni" />
    </Wrap>
  );
}
