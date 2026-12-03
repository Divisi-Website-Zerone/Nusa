"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { IconArrowRight, IconArrowUpRight, IconBook2, IconSparkles, IconUsers } from "@tabler/icons-react";
import AlumniMap from "@/components/AlumniMap";
import Testimonials from "@/components/Testimonials";
import { PILLARS_HOME } from "@/data/site";

const PILLAR_ICONS: Record<string, typeof IconBook2> = { book: IconBook2, users: IconUsers, sparkles: IconSparkles };

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [blur, setBlur] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const h = heroRef.current?.offsetHeight ?? window.innerHeight;
      const p = Math.min(1, Math.max(0, window.scrollY / h));
      setBlur(p);
      const v = videoRef.current;
      if (v) { if (p >= 1 || document.hidden) v.pause(); else v.play().catch(() => {}); }
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", update);
    return () => { window.removeEventListener("scroll", onScroll); document.removeEventListener("visibilitychange", update); cancelAnimationFrame(raf); };
  }, []);

  const blurPx = blur * 14;
  const dim = blur * 0.35;

  return (
    <>
      {/* HERO — sticky 100svh, video, blur progresif mengikuti scroll */}
      <section ref={heroRef} className="sticky top-0 h-[100svh] overflow-hidden">
        <video ref={videoRef} autoPlay muted loop playsInline poster="/hero-poster.jpg"
          className="absolute inset-0 h-full w-full object-cover" aria-label="Video kampus Sekolah Nusa Cendekia">
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 transition-all duration-100"
          style={{ backdropFilter: `blur(${blurPx}px)`, WebkitBackdropFilter: `blur(${blurPx}px)`, background: `rgba(5,13,29,${dim})` }} aria-hidden="true" />
        <div className="relative mx-auto flex h-full w-[97%] max-w-[1448px] flex-col justify-end px-5 pb-24 text-white lg:w-[96%] lg:px-8 lg:pb-28">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="max-w-2xl text-[clamp(44px,6.4vw,92px)] font-medium leading-[1.02]">Tumbuh Berani.<br />Belajar Bermakna.</h1>
            <div className="max-w-md lg:pb-2 lg:text-right">
              <p className="text-[15px] leading-relaxed text-white/80">Setiap anak punya potensi yang berbeda. Kami menghadirkan ruang belajar yang aman, aktif, dan relevan untuk membantu mereka bertumbuh.</p>
              <Link href="/tentang" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#101A13]">Jelajahi sekolah <IconArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* LEMBAR SCROLL — menutupi hero saat di-scroll */}
      <div className="relative z-[100] mt-36 rounded-t-[48px] bg-[var(--bg)] lg:mt-28 lg:rounded-t-[80px]">
        {/* Banner Penerimaan Siswa Baru — menonjol 30% di atas lembar */}
        <section className="mx-auto w-[97%] max-w-[1448px] px-5 pt-0 lg:w-[96%] lg:px-8">
          <div className="relative z-10 -translate-y-[30%] rounded-[40px] border-[6px] border-white bg-nusa px-7 py-9 text-white shadow-[0_16px_32px_rgba(0,0,0,0.18)] sm:px-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-[30px] font-medium leading-tight">Penerimaan Siswa Baru Dibuka</h2>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-white/85">Temukan informasi lengkap seputar pendaftaran, jadwal kunjungan kampus, dan konsultasi bersama tim admisi kami.</p>
              </div>
              <div className="shrink-0 lg:text-right">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">Tahun Ajaran</p>
                <p className="mt-1 text-3xl font-medium">2026/2027</p>
                <Link href="/#spmb" className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0F2C57]">Info Admission <IconArrowRight size={16} /></Link>
              </div>
            </div>
          </div>
        </section>

        {/* Tentang preview */}
        <section className="mx-auto w-[97%] max-w-[1448px] px-5 pb-20 pt-4 lg:w-[96%] lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-nusa dark:text-accent">Tentang Kami</p>
              <h2 className="mt-4 text-[clamp(36px,4.6vw,64px)] font-medium leading-[1.05]">Tentang Nusa Cendekia</h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--muted)]">
                Sekolah Nusa Cendekia mendidik dengan hati sejak 1998, membentuk pembelajar yang percaya diri, peduli, dan siap berkarya. Semua itu dibangun di atas empat pilar utama kami.
              </p>
              <Link href="/tentang" className="mt-6 inline-flex items-center gap-2 rounded-full bg-nusa px-6 py-3 text-sm font-semibold text-white">Jelajahi Sekolah <IconArrowRight size={16} /></Link>
              <ul className="mt-8 max-w-[440px]">
                {PILLARS_HOME.map((p) => {
                  const Ico = PILLAR_ICONS[p.icon] ?? IconBook2;
                  return (
                    <li key={p.name} className="flex items-center gap-3 border-t border-[var(--line)] py-3 first:border-t-0">
                      <Ico size={20} className="text-nusa dark:text-accent" />
                      <span className="text-[15px] font-medium">{p.name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { img: "/images/sains.jpg", title: "Sekolah Nusa Cendekia", solid: false },
                { img: null, title: "Prestasi Siswa", solid: true },
                { img: "/images/kolaboratif.jpg", title: "Laboratorium Sains", solid: false },
                { img: "/images/program-card.jpg", title: "Seni & Musik", solid: false },
              ].map((c) => (
                <article key={c.title} className={`group relative min-h-[180px] overflow-hidden rounded-[24px] ${c.solid ? "bg-nusa text-white" : ""}`}>
                  {c.img && <img src={c.img} alt={c.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />}
                  <div className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 ${c.img ? "bg-gradient-to-t from-black/70 to-transparent pt-10 text-white" : "text-white"}`}>
                    <h3 className="text-base font-medium leading-snug">{c.title}</h3>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-nusa"><IconArrowUpRight size={15} /></span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Program 2x2 */}
        <section className="mx-auto w-[97%] max-w-[1448px] px-5 pb-20 lg:w-[96%] lg:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            <article className="group relative min-h-[440px] overflow-hidden rounded-[28px]">
              <img src="/images/kolaboratif.jpg" alt="Siswa berdiskusi di dalam kelas" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="img-fade absolute inset-0" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">Pembelajaran Kolaboratif</p>
                <h3 className="mt-3 max-w-sm text-4xl font-medium leading-[1.08] sm:text-[44px]">Aktif bertanya.<br />Berani mencoba.</h3>
              </div>
            </article>
            <Link href="/program" className="group relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[28px] bg-nusa p-7 text-white sm:p-9">
              <h3 className="text-4xl font-medium leading-[1.08] sm:text-[44px]">Eksplorasi<br />Sains</h3>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/75">Eksperimen langsung, teknologi, dan proyek nyata membantu siswa memahami konsep.</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">Lihat kurikulum <IconArrowRight size={16} /></span>
            </Link>
            <Link href="/program" className="group relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[28px] bg-nusa p-7 text-white sm:p-9">
              <h3 className="text-4xl font-medium leading-[1.08] sm:text-[44px]">Karakter &amp;<br />Kepemimpinan</h3>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/75">Karakter dibentuk lewat kebiasaan harian: peduli, jujur, dan berani memimpin.</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">Kenal para pendidik <IconArrowRight size={16} /></span>
            </Link>
            <article className="group relative min-h-[440px] overflow-hidden rounded-[28px]">
              <img src="/images/kegiatan.jpg" alt="Siswa berkegiatan di lapangan" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="img-fade absolute inset-0" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">Tumbuh di Luar Kelas</p>
                <h3 className="mt-3 max-w-sm text-4xl font-medium leading-[1.08] sm:text-[44px]">Ruang tumbuh.<br />Tanpa batas.</h3>
              </div>
            </article>
          </div>
        </section>

        {/* Testimoni */}
        <section className="w-full bg-[var(--surface2)]/60 py-20">
          <div className="mx-auto w-[97%] max-w-[1448px] px-5 lg:w-[96%] lg:px-8">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-nusa dark:text-accent">Testimoni</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-center text-[clamp(32px,4vw,52px)] font-medium leading-[1.1]">Apa kata mereka tentang Nusa Cendekia.</h2>
            <div className="mt-12"><Testimonials /></div>
          </div>
        </section>

        {/* Sebaran Alumni */}
        <section className="mx-auto w-[97%] max-w-[1448px] px-5 py-20 lg:w-[96%] lg:px-8">
          <h2 className="text-center text-[clamp(32px,4vw,52px)] font-medium leading-[1.1]">Sebaran Alumni</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-[15px] leading-relaxed text-[var(--muted)]">Alumni Nusa Cendekia melanjutkan studi ke berbagai universitas di Indonesia, Asia, dan dunia.</p>
          <div className="mt-8"><AlumniMap /></div>
        </section>
      </div>
    </>
  );
}
