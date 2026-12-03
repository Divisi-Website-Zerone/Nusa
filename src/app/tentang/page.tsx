import type { Metadata } from "next";
import { IconArrowRight } from "@tabler/icons-react";
import StaffTabs from "@/components/StaffTabs";
import { CtaRow, Wrap } from "@/components/Sections";
import { PILLARS_ALL } from "@/data/site";

export const metadata: Metadata = { title: "Tentang Sekolah — Nusa Cendekia" };

const SLIDES = [
  { img: "/images/sains.jpg", title: "Gedung Sekolah", desc: "Gedung utama Sekolah Nusa Cendekia." },
  { img: "/images/kolaboratif.jpg", title: "Lab Sains", desc: "Eksperimen langsung di laboratorium." },
  { img: "/images/program-card.jpg", title: "Seni & Musik", desc: "Ruang berekspresi dan berani tampil." },
  { img: "/images/kegiatan.jpg", title: "Prestasi", desc: "Setiap capaian dirayakan bersama." },
];

export default function TentangPage() {
  return (
    <Wrap className="pb-4 pt-32 sm:pt-36">
      {/* Hero modern: judul besar + foto lebar dengan kartu statistik kaca */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-nusa dark:text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2E7BE6]" /> Tentang Kami
          </span>
          <h1 className="mt-5 text-[clamp(42px,7vw,96px)] font-medium leading-[0.98]">Tentang<br />Nusa Cendekia</h1>
        </div>
        <p className="max-w-[460px] text-base leading-relaxed text-[var(--muted)] lg:pb-3">
          Mendidik dengan hati sejak 1998 — melalui pengalaman yang menumbuhkan rasa ingin tahu dan karakter untuk masa depan.
          Setiap anak punya potensi yang berbeda, dan kami menghadirkan ruang belajar yang aman, aktif, dan relevan untuk membantu mereka bertumbuh.
        </p>
      </div>

      <figure className="group relative mt-10 overflow-hidden rounded-[32px] lg:mt-14 lg:rounded-[48px]">
        <img src="/images/sains.jpg" alt="Gedung utama Sekolah Nusa Cendekia" className="aspect-[4/3] w-full object-cover transition duration-1000 group-hover:scale-[1.03] sm:aspect-[16/9] lg:aspect-[21/9]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050D1D]/75 via-[#050D1D]/10 to-transparent" />
        <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5 text-white sm:p-8 lg:flex-row lg:items-end lg:justify-between">
          <span className="w-fit rounded-full border border-white/25 bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur-md">Gedung utama Sekolah Nusa Cendekia</span>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { n: "1998", l: "Berdiri sejak" },
              { n: "4", l: "Pilar utama" },
              { n: "18", l: "Universitas tujuan" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl border border-white/20 bg-white/10 px-3 py-3 backdrop-blur-xl sm:min-w-[130px] sm:px-5">
                <p className="text-2xl font-medium leading-none sm:text-4xl">{s.n}</p>
                <p className="mt-1.5 text-[11px] leading-tight text-white/75 sm:text-xs">{s.l}</p>
              </div>
            ))}
          </div>
        </figcaption>
      </figure>

      {/* Galeri bento: Gedung Sekolah, Lab Sains, Seni & Musik, Prestasi */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:h-[600px] lg:grid-cols-4 lg:grid-rows-2">
        {SLIDES.map((s, i) => (
          <figure
            key={s.title}
            className={`group relative min-h-[260px] overflow-hidden rounded-[28px] bg-nusa ${i === 0 ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : i === 1 ? "lg:col-span-2" : ""}`}
          >
            <img src={s.img} alt={s.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050D1D]/80 via-[#050D1D]/10 to-transparent" />
            <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-semibold tracking-wider text-white backdrop-blur-md">0{i + 1}</span>
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white sm:p-6">
              <div>
                <p className="text-xl font-medium sm:text-2xl">{s.title}</p>
                <p className="mt-1 max-w-[280px] text-sm leading-snug text-white/75">{s.desc}</p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-nusa transition group-hover:-rotate-45"><IconArrowRight size={18} /></span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Visi & Misi */}
      <section className="mt-20 text-center">
        <h2 className="text-[clamp(32px,4vw,52px)] font-medium leading-[1.1]">Visi &amp; Misi</h2>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--muted)]">
          Arah yang kami tuju, dibangun di atas empat pilar kami: Akademik Unggul, Karakter &amp; Kepemimpinan, Kreatif &amp; Inovatif, serta Sehat &amp; Bugar.
        </p>
        <div className="mt-10 grid gap-5 text-left lg:grid-cols-2">
          <article className="relative overflow-hidden rounded-[28px] bg-nusa p-8 text-white sm:p-10">
            <span aria-hidden="true" className="pointer-events-none absolute -top-2 right-2.5 select-none text-[clamp(96px,12vw,150px)] font-extrabold leading-none text-white opacity-[0.045]">VISI</span>
            <span className="relative z-10 inline-flex w-fit rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold tracking-wider">VISI</span>
            <p className="relative z-10 mt-6 text-2xl font-medium leading-snug sm:text-[28px]">
              Membentuk pembelajar yang percaya diri, peduli, dan siap berkarya — melalui pengalaman yang menumbuhkan rasa ingin tahu dan karakter untuk masa depan.
            </p>
            <p className="relative z-10 mt-6 text-sm leading-relaxed text-white/75">Mendidik dengan hati sejak 1998, menghadirkan ruang belajar yang aman, aktif, dan relevan untuk setiap anak.</p>
          </article>
          <article className="relative overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-8 sm:p-10">
            <span aria-hidden="true" className="pointer-events-none absolute -top-2 right-2.5 select-none text-[clamp(96px,12vw,150px)] font-extrabold leading-none text-[#123A75] opacity-[0.035] dark:text-white dark:opacity-[0.045]">MISI</span>
            <span className="relative z-10 inline-flex w-fit rounded-full bg-nusa/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-nusa dark:bg-white/10 dark:text-accent">MISI</span>
            <ol className="relative z-10 mt-6 space-y-5">
              {PILLARS_ALL.map((p, i) => (
                <li key={p.name} className="flex gap-4">
                  <span className="text-lg font-semibold text-nusa dark:text-accent">0{i + 1}</span>
                  <span><span className="block font-medium">{p.name}</span><span className="mt-1 block text-sm leading-relaxed text-[var(--muted)]">{p.desc}</span></span>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </section>

      {/* Guru & Staf */}
      <section className="mt-20">
        <h2 className="text-center text-[clamp(32px,4vw,52px)] font-medium leading-[1.1]">Guru &amp; staf kami</h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-[15px] leading-relaxed text-[var(--muted)]">Pendidik dan staf yang mendampingi anak setiap hari — di kelas, di laboratorium, di aula, dan di lapangan.</p>
        <div className="mt-10"><StaffTabs /></div>
      </section>

      <CtaRow title="Kunjungi kampus kami." desc="Lihat langsung ruang belajar, laboratorium, dan kegiatan siswa Nusa Cendekia."
        primary="Info SPMB" primaryHref="/#spmb" secondary="Lihat Program" secondaryHref="/program" />
    </Wrap>
  );
}
