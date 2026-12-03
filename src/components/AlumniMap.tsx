"use client";

import { useEffect, useRef, useState } from "react";
import { UNIVERSITIES } from "@/data/site";
import { DOT_COLS, DOT_GRID, DOT_ROWS, DOT_STEP, DOT_TOP } from "@/data/worldDots";

// Peta Sebaran Alumni — disalin dari preview artifact sekolah-nusa-cendekia:
// - Dasar: peta dunia titik-titik (aset titik preview, fill #C6C7CD) yang
//   ikut di-drag/di-zoom bersama marker. Versi zip sebelumnya TIDAK PUNYA
//   gambar peta sama sekali (hanya latar titik-titik generik), jadi marker
//   melayang di kotak kosong dan peta terlihat rusak.
// - Marker 18 universitas: tombol 38×38px berisi dot 15px biru #2E7BE6
//   border 2px putih; terpilih: dot scale 1.35 + ring 5px rgba(46,123,230,.4).
//   Ukuran dot dijaga konstan saat zoom (counter-scale 1/scale).
// - Tooltip PERSIS preview: CSS :hover / :focus-visible (bukan klik),
//   min-width 170px max-width 230px, bg #123A75, isi nama + "kota · negara
//   — Wilayah region", dan tip-left/tip-right di tepi agar tidak terpotong.
// - Zoom PERSIS preview: TIDAK ADA tombol +/− (preview memang tidak punya);
//   zoom lewat pinch 2-jari, ctrl+wheel, dan double-click ×1.6; faktor 1–6.
//   Wheel biasa dibiarkan scroll halaman.
// - Drag lewat pointer events, ambang gerak >6px, klik ditekan 80ms setelah drag.
// - Tinggi wadah persis preview: 250px (HP), 340px (640–1023px), 500px (≥1024px).
// Koordinat marker adalah perkiraan geografis dari nama universitas di daftar.
// Proyeksi equirectangular, selaras dengan grid titik di data/worldDots.ts.
function project(lat: number, lng: number) {
  return { x: ((lng + 180) / 360) * 100, y: ((DOT_TOP + DOT_STEP / 2 - lat) / (DOT_STEP * DOT_ROWS)) * 100 };
}

// Titik daratan: satu <circle> per sel '1' pada grid.
const DOTS = DOT_GRID.flatMap((row, r) => [...row].flatMap((ch, c) => (ch === "1" ? [{ r, c }] : [])));

function DotMap() {
  return (
    <svg viewBox={`0 0 ${DOT_COLS} ${DOT_ROWS}`} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full text-[#C6C7CD] dark:text-white/25">
      {DOTS.map((d) => <circle key={`${d.r}-${d.c}`} cx={d.c + 0.5} cy={d.r + 0.5} r={0.36} fill="currentColor" />)}
    </svg>
  );
}

export default function AlumniMap() {
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [selected, setSelected] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const suppressClickUntil = useRef(0);
  const drag = useRef<{ sx: number; sy: number; px: number; py: number; moved: boolean } | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ d0: number; s0: number } | null>(null);

  const clampPan = (x: number, y: number, s: number) => {
    const el = boxRef.current;
    if (!el) return { x, y };
    const maxX = Math.max(0, ((s - 1) * el.clientWidth) / 2 + 60);
    const maxY = Math.max(0, ((s - 1) * el.clientHeight) / 2 + 60);
    return { x: Math.max(-maxX, Math.min(maxX, x)), y: Math.max(-maxY, Math.min(maxY, y)) };
  };

  const setZoom = (next: number) => {
    const z = Math.max(1, Math.min(6, next));
    setScale(z);
    if (z === 1) setPan({ x: 0, y: 0 });
  };

  // Ctrl+wheel zoom (wheel biasa = scroll halaman, seperti preview).
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      setZoom(scale + (e.deltaY < 0 ? 0.4 : -0.4));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scale]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = { d0: Math.hypot(a.x - b.x, a.y - b.y), s0: scale };
      drag.current = null;
      return;
    }
    drag.current = { sx: e.clientX, sy: e.clientY, px: pan.x, py: pan.y, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch.current && pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch.current.d0 > 0) setZoom(pinch.current.s0 * (d / pinch.current.d0));
      return;
    }
    if (!drag.current) return;
    const dx = e.clientX - drag.current.sx;
    const dy = e.clientY - drag.current.sy;
    if (Math.abs(dx) + Math.abs(dy) > 6) drag.current.moved = true;
    setPan(clampPan(drag.current.px + dx, drag.current.py + dy, scale));
  };
  const endPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    if (drag.current?.moved) suppressClickUntil.current = Date.now() + 80;
    drag.current = null;
  };

  return (
    <div>
      <div
        ref={boxRef}
        className="relative mx-auto aspect-[2.5/1] w-full max-w-[1300px] touch-none select-none overflow-hidden"
        style={{ cursor: "default" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
        onDoubleClick={() => setZoom(scale * 1.6)}
        role="application"
        aria-label="Peta Sebaran Alumni — geser untuk menggeser peta, arahkan ke titik untuk melihat universitas"
      >
        <div
          className="absolute inset-0"
          style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`, transformOrigin: "center" }}
        >
          {/* Peta dunia titik-titik (aset titik preview) */}
          <DotMap />
          {UNIVERSITIES.map((u) => {
            const p = project(u.lat, u.lng);
            const isSel = selected === u.name;
            const tipSide = p.x < 14 ? "left" : p.x > 80 ? "right" : "center";
            return (
              <button
                key={u.name}
                type="button"
                aria-label={`${u.name}, ${u.city}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (Date.now() < suppressClickUntil.current) return;
                  setSelected(isSel ? null : u.name);
                }}
                onPointerDown={(e) => e.stopPropagation()}
                className="group absolute z-10 cursor-pointer"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: 38,
                  height: 38,
                  transform: `translate(-50%, -50%) scale(${1 / scale})`,
                }}
              >
                <span
                  className={`mx-auto block h-[15px] w-[15px] rounded-full border-2 border-white bg-[#2E7BE6] shadow transition ${
                    isSel ? "scale-[1.35] ring-[5px] ring-[rgba(46,123,230,0.4)]" : "group-hover:scale-125"
                  }`}
                />
                {/* Tooltip — persis preview: muncul saat hover/focus, bukan klik */}
                <span
                  className={`pointer-events-none absolute bottom-[calc(100%-6px)] z-20 min-w-[170px] max-w-[230px] translate-y-1 rounded-[12px] border border-white/20 bg-[#123A75] px-[0.7rem] py-[0.55rem] text-left text-white opacity-0 shadow-[0_16px_32px_rgba(0,0,0,0.3)] transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 ${
                    tipSide === "left" ? "left-0" : tipSide === "right" ? "left-auto right-0" : "left-1/2 -translate-x-1/2 group-hover:-translate-x-1/2 group-focus-visible:-translate-x-1/2"
                  }`}
                >
                  <span className="block text-[13px] font-semibold leading-[1.3]">{u.name}</span>
                  <span className="mt-0.5 block text-[11px] text-white/65">
                    {u.city} · {u.country} — Wilayah {u.region}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="absolute bottom-4 right-4 z-10 hidden rounded-full bg-black/40 px-3 py-1.5 text-[11px] text-white sm:block">
          Geser untuk menggeser peta • Arahkan ke titik untuk detail
        </p>
      </div>
      <p className="mt-3 text-center text-xs text-[var(--muted)]">
        18 universitas tujuan alumni — 6 di Indonesia, 6 di Asia, 6 di dunia. Posisi titik adalah perkiraan geografis.
      </p>
    </div>
  );
}
