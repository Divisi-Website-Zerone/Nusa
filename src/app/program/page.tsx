import type { Metadata } from "next";
import { ProgramIcon } from "@/components/helpers";
import { CtaRow, Wrap } from "@/components/Sections";
import { PROGRAMS } from "@/data/site";

export const metadata: Metadata = { title: "Program — Nusa Cendekia" };

export default function ProgramPage() {
  return (
    <Wrap className="pb-4 pt-32 sm:pt-36">
      <div className="text-center">
        <h1 className="text-[clamp(30px,5vw,64px)] font-medium leading-[1.05]">Program di Nusa Cendekia</h1>
        <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[var(--muted)]">
          Empat program utama yang saling menguatkan: akademik yang kuat, karakter yang baik, kreativitas yang hidup, dan tubuh yang sehat — dijalani lewat pembelajaran aktif setiap hari.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {PROGRAMS.map((p) => (
          <article key={p.no} className="overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--surface)] transition hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)]">
            <div className="relative">
              <img src={p.img} alt={p.title} className="aspect-[16/9] w-full object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#0E1B30]">{p.no}</span>
            </div>
            <div className="p-6 sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-nusa dark:text-accent">{p.field}</p>
              <h2 className="mt-2 text-2xl font-medium leading-tight">{p.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">{p.desc}</p>
              <ul className="mt-5 space-y-3 border-t border-[var(--line)] pt-5">
                {p.items.map((it) => (
                  <li key={it.text} className="flex items-start gap-2.5 text-sm">
                    <span className="mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-lg bg-[#2E7BE6]/10 text-nusa dark:bg-white/10 dark:text-accent">
                      <ProgramIcon name={it.icon} size={15} />
                    </span>
                    <span className="leading-snug">{it.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* Cara belajar di kelas */}
      <section className="mt-20">
        <h2 className="text-center text-[clamp(28px,3.5vw,44px)] font-medium leading-[1.1]">Cara belajar di kelas</h2>
        <div className="mt-8 rounded-[28px] bg-nusa px-7 py-10 text-white sm:px-10">
          <ol className="grid gap-8 md:grid-cols-3 md:divide-x md:divide-white/15">
            {[
              { no: "01", title: "Aktif Bertanya", desc: "Setiap pelajaran dimulai dari rasa ingin tahu." },
              { no: "02", title: "Berani Mencoba", desc: "Eksperimen dan proyek nyata, bukan sekadar hafalan." },
              { no: "03", title: "Belajar dari Bukti", desc: "Kesimpulan ditarik dari bukti yang ditemukan sendiri." },
            ].map((s, i) => (
              <li key={s.no} className={i > 0 ? "md:pl-8" : ""}>
                <span className="text-4xl font-medium text-white/30">{s.no}</span>
                <h3 className="mt-3 text-xl font-medium">{s.title} {i < 2 ? "→" : "✓"}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaRow title="Lihat program ini beraksi." desc="Potret keseharian belajar di Nusa Cendekia — dari lab sains sampai aula musik."
        primary="Baca Cerita" primaryHref="/cerita-lainnya" secondary="Info SPMB" secondaryHref="/#spmb" />
    </Wrap>
  );
}
