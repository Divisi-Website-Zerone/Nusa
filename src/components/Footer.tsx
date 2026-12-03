import Link from "next/link";
import { IconArrowRight, IconBook, IconBrandFacebook, IconBrandInstagram, IconBrandX, IconBrandYoutube, IconClock, IconMail, IconMapPin, IconBrandWhatsapp } from "@tabler/icons-react";

export function SpmbSection() {
  return (
    <section id="spmb" className="mx-auto w-[97%] max-w-[1448px] scroll-mt-24 px-5 py-16 lg:w-[96%] lg:px-8 lg:py-24">
      {/* Layout persis preview: grid 2 kolom (gap-12 / lg gap-20). Kiri: judul +
          deskripsi + tombol. Kanan: baris kontak grid 1 kolom (HP) / 2 kolom
          (≥640px), gap-x-8 gap-y-10. Label h3 tampil 16px regular karena
          override sistem desain (lihat globals.css #spmb h3) — seperti preview.
          Ejaan dan isi persis preview: "Whatsapp", alamat dua baris dengan
          kode pos 40123, jam dua baris dengan en-dash, email satu <p> polos. */}
      <div className="px-2 py-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl">Mulai langkah<br />hebatmu.</h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[var(--muted)]">
              Penerimaan Siswa Baru Tahun Ajaran 2026/2027 sudah dibuka. Jadwalkan kunjungan kampus dan kenali Nusa Cendekia lebih dekat.
            </p>
            <a href="#spmb" className="mt-7 inline-flex items-center gap-2 rounded-full bg-nusa px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5">
              Jadwalkan kunjungan <IconArrowRight size={16} />
            </a>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
            {[
              { icon: IconMail, label: "Email", lines: ["admisi@nusacendekia.sch.id"] },
              { icon: IconBrandWhatsapp, label: "Whatsapp", lines: ["+62 22 555 0188"] },
              { icon: IconMapPin, label: "Alamat", lines: ["Jl. Pendidikan No. 18", "Bandung, Jawa Barat 40123"] },
              { icon: IconClock, label: "Jam Layanan", lines: ["Senin–Jumat", "08.00–16.00 WIB"] },
            ].map((c) => (
              <div key={c.label}>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-nusa dark:text-accent"><c.icon size={20} /></span>
                <h3 className="mt-4 text-sm font-semibold uppercase tracking-wider">{c.label}</h3>
                <p className="mt-1.5 text-sm text-[var(--muted)]">{c.lines.map((l, i) => (<span key={l} className="block">{l}</span>))}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#050D1D] text-white">
      <img src="/images/footer-bg.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="footer-overlay absolute inset-0" />
      <div className="relative mx-auto w-[97%] max-w-[1448px] px-5 pb-10 pt-16 lg:w-[96%] lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 text-lg font-semibold"><IconBook size={22} /> Nusa Cendekia</Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">Mendidik dengan hati sejak 1998. Tumbuh berani, belajar bermakna.</p>
            <div className="mt-5 flex gap-2">
              {[
                { icon: IconBrandInstagram, label: "Instagram" },
                { icon: IconBrandYoutube, label: "YouTube" },
                { icon: IconBrandFacebook, label: "Facebook" },
                { icon: IconBrandX, label: "X" },
              ].map((s) => (
                <a key={s.label} href="#" aria-label={s.label} className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0E1B30] transition hover:-translate-y-0.5"><s.icon size={17} /></a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/70">Sekolah</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li><Link href="/tentang" className="hover:text-white">Tentang kami</Link></li>
              <li><Link href="/program" className="hover:text-white">Program</Link></li>
              <li><Link href="/cerita-lainnya" className="hover:text-white">Cerita sekolah</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/70">Program</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li><Link href="/program" className="hover:text-white">Akademik</Link></li>
              <li><Link href="/program" className="hover:text-white">Pengembangan karakter</Link></li>
              <li><Link href="/program" className="hover:text-white">Kegiatan siswa</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/70">Ikuti Kami</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li><a href="#" className="hover:text-white">Instagram</a></li>
              <li><a href="#" className="hover:text-white">YouTube</a></li>
              <li><a href="#" className="hover:text-white">Facebook</a></li>
              <li><a href="#" className="hover:text-white">X</a></li>
            </ul>
          </div>
        </div>
        <p className="mt-14 select-none text-center text-[clamp(3rem,10vw,7rem)] font-medium leading-none tracking-tight text-white/10">Nusa Cendekia</p>
        <p className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-white/50">© 2025 Sekolah Nusa Cendekia — Tumbuh berani. Belajar bermakna.</p>
      </div>
    </footer>
  );
}
