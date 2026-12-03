# Sekolah Nusa Cendekia — Next.js (port v2.1.0, 2 Des 2026 — perbaikan Testimoni, peta, dan SPMB agar sama persis dengan preview)

Port Next.js 15 App Router dari preview `sekolah-nusa-cendekia` (keadaan terkini 2 Des 2026).
Proyek lama 10 Nov 2026 sudah diganti total — jangan pakai zip lama.

## Jalankan
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build produksi
npm start       # jalankan hasil build
```

## Rute (7, rute sungguhan — bukan hash)
| Rute | Halaman |
|---|---|
| `/` | Beranda — hero video sticky 100svh + blur progresif, banner SPMB, Tentang preview (3 pilar), Program 2×2, Testimoni, Sebaran Alumni |
| `/tentang` | Tentang — intro, galeri 4 foto, Visi & Misi (watermark VISI/MISI opacity rendah), tab Guru & Staf + dock HP |
| `/program` | Program — 4 card program (grid 3 kolom) + list berikon, Cara belajar di kelas |
| `/prestasi` | Prestasi — visualisasi Raihan per Bidang (donut + bar, count-up) + 6 kartu placeholder |
| `/cerita-alumni` | Cerita Alumni — statistik 18/6/12, peta Sebaran Alumni, daftar 18 universitas |
| `/cerita-prestasi` | Cerita Prestasi — kartu unggulan "Merayakan Hasil Bersama" |
| `/cerita-lainnya` | Cerita Lainnya — blok Cerita Unggulan (card 1–3 panel putih) + card 4–5 baris lebar |

Navbar (dropdown Cerita, menu mobile modern, toggle tema), section SPMB, dan footer ada di semua halaman via `src/app/layout.tsx`.

## Desain
- Font DM Sans (self-hosted woff2 di `public/fonts/`), tema **default terang** (tidak ikut preferensi sistem).
- Warna biru tua Nusa: `#1D4E9B`, `#123A75`, `#2E7BE6`, aksen `#8FBBFF`; terang `#EEF3FA`, gelap `#050D1D`. Flat, tanpa glow, tanpa ambient.
- Lenis smooth scroll di-bundle lewat npm (di preview, CDN Lenis gagal dimuat — di sini tidak bergantung CDN).

## Yang dipertahankan apa adanya
- Teks, placeholder (`Nama Guru 1`, `Foto menyusul`, `Tingkat & tahun — menyusul`), dan angka contoh Prestasi (14/9/11/6, total 40, berlabel "Contoh visualisasi").
- Ketidakcocokan "empat pilar" di Beranda vs 3 pilar yang tampil — dipertahankan sampai user memutuskan.
- Link buntu seperti di preview: sosial `href="#"`, "Baca Cerita" kembali ke halaman yang sama, "Jadwalkan kunjungan" ke `#spmb`.

## Yang TIDAK terporting persis (jujur)
1. **Foto stok `lab-sains.jpg`, `seni-musik.jpg`, `prestasi.jpg`** — file aslinya hanya ada di penyimpanan artifact preview dan tidak bisa disalin ke proyek ini; diganti foto sekolah yang sudah ada di proyek lama. Pemetaan yang terpengaruh: testimoni Nadia (preview: `lab-sains.jpg` → di sini `sains.jpg`), Dimas (preview: `seni-musik.jpg` → di sini `program-card.jpg`), Salsabila (preview: `prestasi.jpg` → di sini `hero-bg.jpg`); juga kartu-kartu Tentang/Program yang memakai ketiga foto itu. Ganti file di `public/images/` dengan nama yang sama bila foto aslinya tersedia.
2. **Peta alumni** — di preview memakai library `hatch-maps.js` + SVG peta dunia bertitik (inline). Di sini dasar peta memakai aset titik yang sama (`public/assets/world-dots-light.svg`, titik oranye aset lama disamakan ke abu-abu `#C6C7CD` seperti preview) dengan 18 marker dari lat/lng perkiraan; drag, pinch, ctrl+wheel, double-click zoom (1–6×), dan tooltip hover/focus seperti preview. TIDAK ada tombol zoom +/− karena preview memang tidak memilikinya. Fungsi sama, visual sangat dekat.
3. **Carousel foto Tentang** — di preview berupa carousel autoplay 6 detik; di sini jadi grid 4 foto statis (foto dan judul sama).
4. **Video hero** — dikompres ulang dari file asli 22 detik (1280×720, tanpa audio, 5,1 MB) dari media library; bukan file 3,5 MB dari preview.
5. **Verifikasi klik di browser sungguhan** — build, HTTP 200 per rute, dan screenshot desktop (Beranda: Testimoni, SPMB, peta) sudah dicek di Chromium headless; klik menu/dropdown/tab/peta dan tampilan HP belum dites manual.

## Perbandingan akhir vs preview (2 Des 2026, setelah perbaikan)
Aturan porting: SAMA PERSIS dengan preview — teks, foto, layout, warna, ukuran,
spacing, dan perilaku tiap section meniru preview; yang diperbaiki hanya yang
rusak di port Next.js sebelumnya:
- **Testimoni** — penyebab rusak: inline style `transform` menimpa class scale
  Tailwind (kartu aktif tidak membesar), `left: calc(50% - 90px)` salah untuk
  lebar 220px, offset tidak melingkar (kipas berat sebelah), dan pemetaan foto
  salah semua. Diperbaiki dengan geometri persis preview (stage 395px, kartu
  samping 230×290 langkah 238px rotasi 5° scale .88, kartu aktif 285×390
  border putih 7px, tombol kutip putih 58px menggantung 14px di bawah stage,
  nama+peran hanya di kartu aktif, dot aktif pill 30px) + kutipan lengkap
  persis preview. Diverifikasi lewat screenshot: kipas seimbang, tombol kutip utuh.
- **Peta Sebaran Alumni** — penyebab rusak: port lama TIDAK PUNYA gambar peta
  sama sekali (hanya latar titik generik), drag macet karena pointer capture
  dipasang di `e.target`, pan tanpa batas, dan ada cabang mati "Peta gagal
  dimuat". Diperbaiki: dasar peta titik preview, drag dengan capture di wadah,
  pan dijepit, zoom pinch/ctrl+wheel/double-click, tooltip hover/focus
  menempel marker. Diverifikasi lewat screenshot: titik abu-abu merata,
  marker biru di posisi geografisnya.
- **CTA/SPMB** — penyebab rusak: port lama memakai layout panel tengah dengan
  grid kontak 4 kolom dalam wadah max-w-3xl (768px), sehingga email
  `admisi@nusacendekia.sch.id` (tanpa spasi) meluber menimpa kolom WhatsApp.
  Preview sebenarnya layout 2 kolom (kiri judul+tombol, kanan kontak grid
  1→2 kolom). Diperbaiki ke layout preview persis, termasuk ejaan "Whatsapp",
  alamat dua baris dengan kode pos 40123, jam dua baris, dan override
  `#spmb h3 { 16px/400 }`. Diverifikasi lewat screenshot: 4 item kontak rapi,
  tidak bertumpuk di desktop.
- Foto testimoni yang "tidak cocok nama" adalah perilaku preview itu sendiri
  (foto generik sekolah dipakai ulang, bukan potret) — bukan bug porting, jadi
  dipertahankan apa adanya.
