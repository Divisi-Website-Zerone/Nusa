"use client";

import { useEffect, useRef, useState } from "react";
import { IconBallFootball, IconFlask, IconMusic, IconTrophy, IconUsers } from "@tabler/icons-react";
import { RAIHAN } from "@/data/site";

// Visualisasi "Raihan per Bidang": donut interaktif + kartu bidang yang bisa di-hover/klik.
// ANGKA CONTOH — akan diganti data asli begitu daftar prestasi dikirim.
const R = 80;
const CIRC = 2 * Math.PI * R;
const TOTAL = RAIHAN.reduce((a, r) => a + r.value, 0);
const ICONS: Record<string, typeof IconFlask> = {
  "Akademik & Sains": IconFlask,
  "Seni & Musik": IconMusic,
  Olahraga: IconBallFootball,
  "Karakter & Kepemimpinan": IconUsers,
};

// Satu progres 0→1 (ease-out) untuk donut, bar, dan angka sekaligus.
function useProgress(start: boolean) {
  const [p, setP] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const x = Math.min(1, (t - t0) / 1100);
      setP(1 - Math.pow(1 - x, 3));
      if (x < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start]);
  return p;
}

export default function PrestasiChart() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const p = useProgress(visible);
  const active = hover ?? pinned;
  const sel = active !== null ? RAIHAN[active] : null;
  const max = Math.max(...RAIHAN.map((r) => r.value));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = (i: number) => setPinned((v) => (v === i ? null : i));
  const hoverProps = (i: number) => ({
    onMouseEnter: () => setHover(i),
    onMouseLeave: () => setHover(null),
    onFocus: () => setHover(i),
    onBlur: () => setHover(null),
    onClick: () => toggle(i),
  });

  let acc = 0;
  return (
    <div ref={ref} className="relative overflow-hidden rounded-[32px] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-10 lg:rounded-[40px] lg:p-12">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2E7BE6]/10 blur-3xl" />
      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-2xl font-medium sm:text-[34px]">Raihan per Bidang</h3>
          <p className="mt-2 text-sm text-[var(--muted)]">Arahkan atau ketuk sebuah bidang untuk melihat rinciannya.</p>
        </div>
        <span className="rounded-full bg-nusa/10 px-3 py-1.5 text-xs font-semibold text-nusa dark:bg-white/10 dark:text-accent">Contoh visualisasi</span>
      </div>

      <div className="relative mt-10 grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
        <div className="mx-auto">
          <svg viewBox="0 0 200 200" className="h-[250px] w-[250px] sm:h-[300px] sm:w-[300px]" role="img" aria-label={`Diagram donut raihan per bidang, total contoh ${TOTAL}`}>
            <circle cx="100" cy="100" r={R} fill="none" strokeWidth="24" className="stroke-[#0E1B30]/[0.07] dark:stroke-white/10" />
            {RAIHAN.map((r, i) => {
              const frac = r.value / TOTAL;
              const dash = Math.max(0, frac * CIRC - 5) * p;
              const offset = -acc * CIRC;
              acc += frac;
              const on = active === i;
              return (
                <circle
                  key={r.field} cx="100" cy="100" r={R} fill="none" stroke={r.color}
                  strokeWidth={on ? 32 : 24} strokeDasharray={`${dash} ${CIRC}`} strokeDashoffset={offset}
                  transform="rotate(-90 100 100)" tabIndex={0} role="button" aria-label={`${r.field}: ${r.value} (${r.pct}%)`}
                  className="cursor-pointer outline-none"
                  style={{ opacity: active === null || on ? 1 : 0.3, transition: "stroke-width .25s ease, opacity .25s ease" }}
                  {...hoverProps(i)}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(i); } }}
                />
              );
            })}
            <g className="pointer-events-none fill-[#0E1B30] dark:fill-white" textAnchor="middle">
              <text x="100" y="98" fontSize="38" fontWeight="600">{Math.round((sel ? sel.value : TOTAL) * p)}</text>
              <text x="100" y="118" fontSize={sel ? 9.5 : 11} opacity="0.6">{sel ? sel.field : "total contoh"}</text>
              {sel && <text x="100" y="133" fontSize="10" fontWeight="600" fill={sel.color === "#B9D2F7" ? "#2E7BE6" : sel.color}>{sel.pct}%</text>}
            </g>
          </svg>
        </div>

        <div className="grid gap-3">
          {RAIHAN.map((r, i) => {
            const Ico = ICONS[r.field] ?? IconTrophy;
            const on = active === i;
            return (
              <button
                key={r.field} type="button" aria-pressed={pinned === i} {...hoverProps(i)}
                className={`group rounded-[22px] border p-4 text-left transition duration-300 sm:p-5 ${
                  on ? "border-[#2E7BE6]/60 bg-[#2E7BE6]/10 shadow-[0_12px_28px_rgba(46,123,230,0.15)] lg:-translate-x-1" : "border-[var(--line)] hover:border-[#2E7BE6]/40"
                } ${active !== null && !on ? "opacity-60" : ""}`}
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-[#0E1B30]" style={{ background: r.color }}><Ico size={22} /></span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[15px] font-medium">{r.field}</p>
                      {r.top && <span className="rounded-full bg-[#B8860B]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#8a6508] dark:text-[#E8C15A]">Terbanyak</span>}
                    </div>
                    <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-[#0E1B30]/[0.07] dark:bg-white/10">
                      <div className="h-full rounded-full" style={{ width: `${(r.value / max) * 100 * p}%`, background: `linear-gradient(90deg, ${r.color}, #2E7BE6)` }} />
                    </div>
                  </div>
                  <p className="shrink-0 text-right">
                    <span className="block text-3xl font-semibold leading-none tabular-nums">{Math.round(r.value * p)}</span>
                    <span className="mt-1 block text-xs text-[var(--muted)]">{r.pct}%</span>
                  </p>
                </div>
              </button>
            );
          })}
          <p className="text-xs leading-relaxed text-[var(--muted)]">Visualisasi contoh — angka di atas adalah contoh susunan dan akan diganti dengan data prestasi asli begitu daftar prestasinya dikirim.</p>
        </div>
      </div>
    </div>
  );
}

