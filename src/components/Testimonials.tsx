"use client";

import { useEffect, useState } from "react";
import { VOICES } from "@/data/site";

// Carousel testimoni — disalin dari preview artifact sekolah-nusa-cendekia
// (geometri persis dari CSS preview):
// - Stage 395px, kartu samping 230×290 top 70px, langkah offset 238px,
//   rotasi 5°/offset, scale .88, opacity .82; kartu aktif 285×390 top 0,
//   border 7px putih, radius 24px, shadow 0 25px 45px rgba(0,0,0,.35).
// - Nama+peran HANYA tampil di kartu aktif (preview: .voice-label
//   display:none, .is-active display:flex).
// - Tombol kutip 58px menggantung 14px di bawah stage (bottom -14px),
//   lingkaran PUTIH berisi karakter “ (Georgia 38px), warna #17457F —
//   selamat dari terpotong karena section punya padding-bottom besar.
// - Blok kutipan max-w 650px, mt 50px, h3 29px/500, teks 15px/1.6;
//   dot 9px, dot aktif pill 30px.
// - Foto tiap suara dipertahankan PERSIS seperti preview (foto generik
//   sekolah yang dipakai ulang — Ibu Ratna=kolaboratif, Nadia=lab-sains,
//   Dimas=seni-musik, Salsabila=prestasi, Bapak Andi=kegiatan). Tiga foto
//   (lab-sains, seni-musik, prestasi) tidak tersedia di luar preview,
//   jadi dipakai foto terdekat yang ada di proyek — dicatat di README.
// Yang diperbaiki HANYA bug port Next.js sebelumnya: inline style transform
// dulu menimpa class scale Tailwind sehingga kartu aktif tidak membesar,
// left calc(50% - 90px) salah untuk lebar 220px, dan offset tidak melingkar
// sehingga kipas berat sebelah di ujung daftar.

function circularOffset(i: number, active: number, n: number) {
  return ((i - active + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [mobile, setMobile] = useState(false);
  const v = VOICES[active];
  // Langkah offset kartu samping persis preview: 238px desktop, 158px ≤640px.
  const STEP = mobile ? 158 : 238;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % VOICES.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <div>
      {/* Stage kipas 395px — tanpa overflow:hidden supaya tombol kutip
          yang menggantung 14px di bawah stage tidak terpotong. */}
      <div className="testi-stage relative mx-auto" style={{ height: 395, maxWidth: 1180 }}>
        {VOICES.map((voice, i) => {
          const offset = circularOffset(i, active, VOICES.length);
          const abs = Math.abs(offset);
          const isActive = abs === 0;
          return (
            <button
              key={voice.name}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Testimoni ${voice.name}`}
              className={`absolute left-1/2 overflow-hidden rounded-[18px] transition-all duration-500 ${
                isActive ? "z-[4] rounded-[24px] border-[7px] border-white shadow-[0_25px_45px_rgba(0,0,0,0.35)]" : "z-[2] opacity-[0.82]"
              }`}
              style={{
                top: isActive ? 0 : 70,
                width: isActive ? 285 : 230,
                height: isActive ? 390 : 290,
                transform: `translateX(calc(-50% + ${offset * STEP}px)) rotate(${offset * 5}deg) scale(${isActive ? 1 : 0.88})`,
                transformOrigin: "center center",
              }}
            >
              <img src={voice.img} alt="" className="h-full w-full object-cover" />
              {isActive && (
                <span className="absolute inset-x-0 bottom-0 flex flex-col bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-10 text-left text-white">
                  <span className="block text-sm font-semibold">{voice.name}</span>
                  <span className="block text-[11px] text-white/75">{voice.role}</span>
                </span>
              )}
            </button>
          );
        })}
        {/* Tombol kutip — persis preview: 58px, putih, “ Georgia 38px, #17457F,
            menggantung 14px di bawah stage. */}
        <button
          type="button"
          aria-label="Testimoni berikutnya"
          onClick={() => setActive((a) => (a + 1) % VOICES.length)}
          className="absolute bottom-[-14px] left-1/2 z-[6] flex h-[58px] w-[58px] -translate-x-1/2 items-center justify-center rounded-full border border-[rgba(18,42,74,0.08)] bg-white text-[#17457F] shadow-[0_8px_18px_rgba(0,0,0,0.18)]"
          style={{ fontFamily: "Georgia, serif", fontSize: 38, lineHeight: 1, paddingTop: 10 }}
        >
          &ldquo;
        </button>
      </div>

      {/* Blok kutipan — persis preview */}
      <div className="mx-auto mt-[50px] max-w-[650px] text-center">
        <h3 className="text-[29px] font-medium leading-[1.2] tracking-[-0.02em]">{v.title}</h3>
        <p className="mt-3 text-[15px] leading-[1.6] text-[var(--muted)]">{v.quote}</p>
        <div className="mt-7 flex justify-center gap-2">
          {VOICES.map((voice, i) => (
            <button
              key={voice.name}
              type="button"
              aria-label={`Pilih testimoni ${i + 1}`}
              onClick={() => setActive(i)}
              className="flex h-[26px] items-center justify-center"
            >
              <span
                className={`block h-[9px] rounded-full transition-all ${
                  i === active ? "w-[30px] bg-[#123A75] dark:bg-[#8FBBFF]" : "w-[9px] bg-[#0E1B30]/25 dark:bg-white/30"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
      <p className="mt-6 text-center text-xs text-[var(--muted)]">
        Nama dan kutipan di atas adalah contoh desain — testimoni asli menyusul.
      </p>
    </div>
  );
}
