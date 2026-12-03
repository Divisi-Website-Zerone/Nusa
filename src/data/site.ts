// Data situs — disalin dari preview Sekolah Nusa Cendekia (2 Des 2026).
// JANGAN karang data baru: placeholder tetap placeholder, angka contoh tetap berlabel contoh.

export const PILLARS_HOME = [
  { name: "Akademik Unggul", icon: "book" },
  { name: "Karakter & Kepemimpinan", icon: "users" },
  { name: "Kreatif & Inovatif", icon: "sparkles" },
] as const;

export const PILLARS_ALL = [
  { name: "Akademik Unggul", desc: "Belajar yang aktif dan bermakna, lewat eksperimen, proyek nyata, dan kesimpulan dari bukti." },
  { name: "Karakter & Kepemimpinan", desc: "Mentoring bersama pendidik, kegiatan sosial, dan kerja sama tim dalam proyek kelas." },
  { name: "Kreatif & Inovatif", desc: "Ansambel musik, desain dan karya kreatif, serta ruang berani tampil dan berkarya." },
  { name: "Sehat & Bugar", desc: "Olahraga dan permainan tim, kegiatan belajar di luar ruang, serta gaya hidup aktif." },
];

export const PROGRAMS = [
  {
    no: "01", field: "Akademik", title: "Eksplorasi Sains", img: "/images/sains.jpg",
    desc: "Eksperimen langsung, teknologi, dan proyek nyata membantu siswa memahami konsep sekaligus melatih cara berpikir kritis.",
    items: [
      { icon: "flask", text: "Eksperimen langsung di laboratorium" },
      { icon: "briefcase", text: "Proyek nyata lintas mata pelajaran" },
      { icon: "search-check", text: "Belajar menarik kesimpulan dari bukti" },
    ],
  },
  {
    no: "02", field: "Karakter", title: "Karakter & Kepemimpinan", img: "/images/kolaboratif.jpg",
    desc: "Karakter dibentuk lewat kebiasaan harian: peduli, jujur, dan berani memimpin dari hal kecil.",
    items: [
      { icon: "chat", text: "Mentoring bersama pendidik" },
      { icon: "heart", text: "Kegiatan sosial dan kepedulian" },
      { icon: "users", text: "Kerja sama tim dalam proyek kelas" },
    ],
  },
  {
    no: "03", field: "Kreativitas", title: "Seni, Kreativitas & Musik", img: "/images/kegiatan.jpg",
    desc: "Seni dan musik memberi ruang bagi anak untuk berekspresi, berani tampil, dan berkarya.",
    items: [
      { icon: "music", text: "Ansambel musik dan seni pertunjukan" },
      { icon: "palette", text: "Desain dan karya kreatif" },
      { icon: "mic", text: "Ruang berani tampil dan berkarya" },
    ],
  },
  {
    no: "04", field: "Kesehatan", title: "Sehat & Bugar", img: "/images/program-card.jpg",
    desc: "Tubuh yang sehat mendukung belajar yang fokus: bergerak, bermain, dan beristirahat dengan cukup.",
    items: [
      { icon: "trophy", text: "Olahraga dan permainan tim" },
      { icon: "sun", text: "Kegiatan belajar di luar ruang" },
      { icon: "activity", text: "Sportivitas dan gaya hidup aktif" },
    ],
  },
];

// Testimoni: 5 suara komunitas — contoh desain di preview, BUKAN testimoni asli.
// Judul + kutipan LENGKAP disalin persis dari preview (VOICES di preview).
// Foto dipertahankan PERSIS seperti preview (foto generik sekolah, pemetaan
// yang sama per suara). Foto lab-sains.jpg, seni-musik.jpg, dan prestasi.jpg
// tidak tersedia di luar preview, jadi untuk ketiganya dipakai foto terdekat
// yang ada di proyek ini — dicatat di README sebagai keterbatasan.
export const VOICES = [
  { name: "Ibu Ratna", role: "Orang Tua Siswa", title: "Anak saya tumbuh jauh lebih percaya diri.", quote: "Dulu ia pemalu dan jarang bicara di kelas. Di Nusa Cendekia ia didorong bertanya dan berdiskusi, dan gurunya mendampingi dengan sabar. Sekarang ia berani menyampaikan pendapat — di sekolah maupun di rumah.", img: "/images/kolaboratif.jpg" },
  { name: "Nadia", role: "Siswa", title: "Belajar sains terasa seperti jadi peneliti.", quote: "Kami tidak hanya menghafal dari buku. Di laboratorium kami bereksperimen langsung, mencatat hasil, lalu menarik kesimpulan dari bukti. Konsep yang dulu terasa abstrak jadi masuk akal.", img: "/images/sains.jpg" },
  { name: "Dimas", role: "Siswa", title: "Di ansambel, saya belajar berani tampil.", quote: "Setiap orang memegang peran dalam ansambel musik, jadi kami belajar mendengarkan satu sama lain dan berlatih sampai harmonis. Dari situ saya berani tampil dan bekerja sama dalam tim apa pun.", img: "/images/program-card.jpg" },
  { name: "Salsabila", role: "Alumni", title: "Bekalnya terasa sampai bangku kuliah.", quote: "Kebiasaan aktif bertanya, berani mencoba, dan belajar dari bukti yang dilatih sejak di Nusa Cendekia sangat membantu saya di perkuliahan. Fondasi karakternya juga membuat saya cepat beradaptasi.", img: "/images/hero-bg.jpg" },
  { name: "Bapak Andi", role: "Orang Tua Siswa", title: "Sekolah yang hidup setiap hari.", quote: "Anak kami belajar di kelas, bergerak di lapangan, dan ikut kegiatan sosial. Tubuhnya sehat, karakternya tumbuh, dan hampir setiap hari ada cerita baru yang ia bawa pulang.", img: "/images/kegiatan.jpg" },
];

// Sebaran Alumni — 18 universitas tujuan (lat/lng perkiraan untuk posisi marker di peta).
export const UNIVERSITIES = [
  { name: "Universitas Indonesia", country: "Indonesia", city: "Depok", region: "Indonesia", lat: -6.36, lng: 106.83 },
  { name: "Institut Teknologi Bandung", country: "Indonesia", city: "Bandung", region: "Indonesia", lat: -6.89, lng: 107.61 },
  { name: "Universitas Gadjah Mada", country: "Indonesia", city: "Sleman, DI Yogyakarta", region: "Indonesia", lat: -7.77, lng: 110.38 },
  { name: "Universitas Airlangga", country: "Indonesia", city: "Surabaya", region: "Indonesia", lat: -7.27, lng: 112.76 },
  { name: "IPB University", country: "Indonesia", city: "Bogor", region: "Indonesia", lat: -6.56, lng: 106.73 },
  { name: "Universitas Diponegoro", country: "Indonesia", city: "Semarang", region: "Indonesia", lat: -7.05, lng: 110.44 },
  { name: "National University of Singapore", country: "Singapura", city: "Singapura", region: "Asia", lat: 1.3, lng: 103.77 },
  { name: "Nanyang Technological University", country: "Singapura", city: "Singapura", region: "Asia", lat: 1.35, lng: 103.68 },
  { name: "University of Malaya", country: "Malaysia", city: "Kuala Lumpur", region: "Asia", lat: 3.12, lng: 101.65 },
  { name: "The University of Tokyo", country: "Jepang", city: "Tokyo", region: "Asia", lat: 35.71, lng: 139.76 },
  { name: "Seoul National University", country: "Korea Selatan", city: "Seoul", region: "Asia", lat: 37.46, lng: 126.95 },
  { name: "Tsinghua University", country: "Tiongkok", city: "Beijing", region: "Asia", lat: 40.0, lng: 116.33 },
  { name: "University of Oxford", country: "Inggris", city: "Oxford", region: "Dunia", lat: 51.75, lng: -1.26 },
  { name: "University of Cambridge", country: "Inggris", city: "Cambridge", region: "Dunia", lat: 52.2, lng: 0.12 },
  { name: "Harvard University", country: "Amerika Serikat", city: "Cambridge, MA", region: "Dunia", lat: 42.38, lng: -71.12 },
  { name: "Stanford University", country: "Amerika Serikat", city: "Stanford, CA", region: "Dunia", lat: 37.43, lng: -122.17 },
  { name: "University of Toronto", country: "Kanada", city: "Toronto", region: "Dunia", lat: 43.66, lng: -79.4 },
  { name: "University of Melbourne", country: "Australia", city: "Melbourne", region: "Dunia", lat: -37.8, lng: 144.96 },
];

// Raihan per Bidang — ANGKA CONTOH (bukan data asli), total 40.
export const RAIHAN = [
  { field: "Akademik & Sains", value: 14, pct: 35, color: "#2E7BE6", top: true },
  { field: "Seni & Musik", value: 9, pct: 22.5, color: "#8FBBFF", top: false },
  { field: "Olahraga", value: 11, pct: 27.5, color: "#6EA8FE", top: false },
  { field: "Karakter & Kepemimpinan", value: 6, pct: 15, color: "#B9D2F7", top: false },
];

export const PRESTASI_PLACEHOLDER = [
  { category: "Akademik & Sains" }, { category: "Akademik & Sains" },
  { category: "Seni & Musik" }, { category: "Seni & Musik" },
  { category: "Olahraga" }, { category: "Karakter & Kepemimpinan" },
];

export const STAFF_TABS = [
  { id: "guru", label: "Guru", count: 6, prefix: "Nama Guru", initial: "NG" },
  { id: "staf", label: "Staf", count: 4, prefix: "Nama Staf", initial: "NS" },
  { id: "manajerial", label: "Managerial", count: 4, prefix: "Nama Pimpinan", initial: "NP" },
  { id: "lainnya", label: "Lainnya", count: 4, prefix: "Nama Anggota Tim", initial: "NA" },
] as const;

export const STORIES = [
  { no: "01", cat: "Cerita Unggulan — Sains", title: "Pagi Eksperimen di Lab Sains", img: "/images/sains.jpg", ratio: "21/9" },
  { no: "02", cat: "Seni & Musik", title: "Harmoni di Aula Musik", img: "/images/kegiatan.jpg", ratio: "16/10" },
  { no: "03", cat: "Kelas", title: "Diskusi yang Hidup di Kelas", img: "/images/kolaboratif.jpg", ratio: "16/10" },
  { no: "04", cat: "Olahraga", title: "Tumbuh di Lapangan", img: "/images/program-card.jpg", ratio: "16/10" },
  { no: "05", cat: "Pembelajaran Aktif", title: "Belajar Lewat Proyek Nyata", img: "/images/hero-bg.jpg", ratio: "16/10" },
];
