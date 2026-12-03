import type { Metadata } from "next";
import AlumniMap from "@/components/AlumniMap";
import { CtaRow, SplitHead, Wrap } from "@/components/Sections";
import { UNIVERSITIES } from "@/data/site";

export const metadata: Metadata = { title: "Cerita Alumni — Nusa Cendekia" };

const REGIONS = ["Indonesia", "Asia", "Dunia"] as const;

export default function CeritaAlumniPage() {
  return (
    <Wrap className="pb-4 pt-32 sm:pt-36">
      <SplitHead
        title="Cerita Alumni"
        desc="Kisah para alumni Nusa Cendekia dan jejak langkah mereka setelah lulus — melanjutkan studi ke berbagai universitas di Indonesia, Asia, dan dunia."
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        <div className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-6">
          <p className="text-4xl font-medium">18</p><p className="mt-2 font-medium">Universitas Tujuan</p>
          <p className="mt-1 text-sm text-[var(--muted)]">Alumni melanjutkan studi ke 18 universitas.</p>
        </div>
        <div className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-6">
          <p className="text-4xl font-medium">6</p><p className="mt-2 font-medium">di Indonesia</p>
          <p className="mt-1 text-sm text-[var(--muted)]">Dari Depok, Bandung, Yogyakarta, Bogor, Semarang, sampai Surabaya.</p>
        </div>
        <div className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-6">
          <p className="text-4xl font-medium">12</p><p className="mt-2 font-medium">di Asia &amp; Dunia</p>
          <p className="mt-1 text-sm text-[var(--muted)]">Singapura, Malaysia, Jepang, Korea Selatan, Tiongkok, Inggris, Amerika Serikat, Kanada, dan Australia.</p>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="text-[clamp(28px,3.5vw,44px)] font-medium leading-[1.1]">Sebaran Alumni</h2>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[var(--muted)]">Klik titik di peta untuk melihat universitas tujuan alumni.</p>
        <div className="mt-8"><AlumniMap /></div>
      </section>

      <section className="mt-16">
        <h2 className="text-[clamp(28px,3.5vw,44px)] font-medium leading-[1.1]">Universitas tujuan alumni</h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {REGIONS.map((region) => (
            <div key={region} className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-6">
              <h3 className="text-lg font-medium">{region}</h3>
              <ul className="mt-4 space-y-3">
                {UNIVERSITIES.filter((u) => u.region === region).map((u) => (
                  <li key={u.name} className="border-t border-[var(--line)] pt-3 first:border-t-0 first:pt-0">
                    <p className="text-sm font-medium">{u.name}</p>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">{u.city}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CtaRow title="Mulai langkah hebatmu di sini." desc="Penerimaan Siswa Baru Tahun Ajaran 2026/2027 sudah dibuka."
        primary="Info SPMB" primaryHref="/#spmb" secondary="Tentang Sekolah" secondaryHref="/tentang" />
    </Wrap>
  );
}
