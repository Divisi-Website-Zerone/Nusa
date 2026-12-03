"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconArrowRight, IconBook, IconChevronDown, IconFlask,
  IconHeartHandshake, IconHome, IconMoon, IconPalette, IconSchool, IconSparkles,
  IconSun, IconTrophy, IconUsers,
} from "@tabler/icons-react";

const NAV = [
  { href: "/", label: "Beranda", icon: IconHome },
  { href: "/tentang", label: "Tentang", icon: IconSchool },
  { href: "/program", label: "Program", icon: IconFlask },
  { href: "/prestasi", label: "Prestasi", icon: IconTrophy },
];

const CERITA = [
  { href: "/cerita-alumni", label: "Cerita Alumni", desc: "Kisah alumni dan sebaran universitas tujuan.", icon: IconSchool },
  { href: "/cerita-prestasi", label: "Cerita Prestasi", desc: "Merayakan hasil bersama.", icon: IconTrophy },
  { href: "/cerita-lainnya", label: "Cerita Lainnya", desc: "Potret keseharian di sekolah.", icon: IconBook },
];

function isCerita(p: string) { return p.startsWith("/cerita"); }

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCerita, setMobileCerita] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setMobileOpen(false); setDropOpen(false); }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMobileOpen(false); setDropOpen(false); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    const dark = html.getAttribute("data-theme") !== "dark";
    html.setAttribute("data-theme", dark ? "dark" : "light");
    try { localStorage.setItem("nusa-theme", dark ? "dark" : "light"); } catch { /* abaikan */ }
  };

  const enterDrop = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setDropOpen(true); };
  const leaveDrop = () => { closeTimer.current = setTimeout(() => setDropOpen(false), 450); };

  const active = (href: string) => pathname === href;
  // Di halaman selain Beranda + belum di-scroll, navbar duduk di atas latar terang:
  // pill putih, teks gelap. Di atas hero (Beranda) dan saat melayang: pill gelap, teks putih.
  const light = pathname !== "/" && !scrolled;
  const linkCls = (on: boolean) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      on ? (light ? "bg-nusa text-white" : "bg-white text-[#0E1B30]")
      : light ? "text-[#0E1B30]/70 hover:text-[#0E1B30]" : "text-white/85 hover:text-white"
    }`;

  return (
    <>
      <header className="site-header fixed inset-x-0 top-0 z-[9999]">
        <div className="mx-auto w-[97%] max-w-[1448px] lg:w-[96%]">
          <div
            className={`mx-auto mt-3 flex items-center justify-between gap-3 rounded-full px-3 py-2 transition-all duration-500 ${
              scrolled ? "max-w-[940px]" : "max-w-[1448px]"
            } ${
              scrolled
                ? "border border-white/15 bg-[#123A75]/70 text-white shadow-[0_10px_30px_rgba(18,58,117,0.35)] backdrop-blur-xl backdrop-saturate-150 dark:border-transparent dark:bg-[#050D1D]/88 dark:shadow-[0_10px_30px_rgba(0,0,0,0.25)] dark:backdrop-blur-md dark:backdrop-saturate-100"
                : light
                  ? "bg-white/95 text-[#0E1B30] shadow-[0_8px_24px_rgba(14,27,48,0.12)] backdrop-blur-md"
                  : "bg-transparent text-white"
            }`}
          >
            <Link href="/" className="flex min-w-0 items-center gap-2">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-nusa">
                <IconBook size={18} />
              </span>
              <span className="truncate text-[17px] font-semibold tracking-tight">Nusa Cendekia</span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className={linkCls(active(n.href))}>{n.label}</Link>
              ))}
              <div className="relative" onMouseEnter={enterDrop} onMouseLeave={leaveDrop}>
                <button
                  type="button"
                  aria-expanded={dropOpen}
                  onClick={() => setDropOpen((v) => !v)}
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition ${
                    isCerita(pathname) ? (light ? "bg-nusa text-white" : "bg-white text-[#0E1B30]") : light ? "text-[#0E1B30]/70 hover:text-[#0E1B30]" : "text-white/85 hover:text-white"
                  }`}
                >
                  Cerita <IconChevronDown size={15} className={`transition-transform ${dropOpen ? "rotate-180" : ""}`} />
                </button>
                {dropOpen && (
                  <div className="absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-2.5">
                    <div className="overflow-hidden rounded-2xl border border-black/10 bg-white p-2 shadow-[0_20px_40px_rgba(0,0,0,0.25)]">
                      {CERITA.map((c) => (
                        <Link key={c.href} href={c.href} onClick={() => setDropOpen(false)}
                          className="flex items-start gap-3 rounded-xl px-3 py-3 transition hover:bg-[#EEF3FA]">
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1D4E9B]/10 text-nusa"><c.icon size={18} /></span>
                          <span>
                            <span className="block text-sm font-semibold text-[#0E1B30]">{c.label}</span>
                            <span className="mt-0.5 block text-xs leading-relaxed text-[#0E1B30]/60">{c.desc}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </nav>

            <div className="flex items-center gap-2">
              <button type="button" onClick={toggleTheme} aria-label="Ganti tema terang/gelap"
                className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition ${light ? "bg-[#0E1B30]/8 hover:bg-[#0E1B30]/15" : "bg-white/15 text-white hover:bg-white/25"}`}>
                <IconSun size={18} className="hidden dark:block" />
                <IconMoon size={18} className="dark:hidden" />
              </button>
              <Link href="/#spmb" className="hidden items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0F2C57] transition hover:-translate-y-0.5 sm:flex">
                Info SPMB <IconArrowRight size={16} />
              </Link>
              <button type="button" aria-label={mobileOpen ? "Tutup menu" : "Buka menu"} aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((v) => !v)}
                className={`flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-md lg:hidden ${light ? "bg-[#0E1B30]/8" : "bg-white/15 text-white"}`}>
                <span className="relative block h-4 w-5">
                  <span className={`absolute left-0 top-0 h-[2px] w-5 rounded bg-current transition-all duration-300 ${mobileOpen ? "top-[7px] rotate-45" : ""}`} />
                  <span className={`absolute left-0 top-[7px] h-[2px] w-3.5 rounded bg-current transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
                  <span className={`absolute bottom-0 left-0 h-[2px] w-5 rounded bg-current transition-all duration-300 ${mobileOpen ? "bottom-[7px] -rotate-45" : ""}`} />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Menu mobile modern */}
        {mobileOpen && (
          <div className="fixed inset-0 z-[9990] bg-[#050D1D]/45 backdrop-blur-[12px] lg:hidden" onClick={() => setMobileOpen(false)} aria-hidden="true" />
        )}
        <div className={`fixed right-0 top-0 z-[9999] h-full w-[80%] max-w-[340px] overflow-y-auto bg-[#050D1D] p-5 text-white shadow-[0_0_40px_rgba(0,0,0,0.4)] transition-transform duration-300 lg:hidden ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-base font-semibold"><IconBook size={20} /> Nusa Cendekia</span>
            <button type="button" onClick={() => setMobileOpen(false)} aria-label="Tutup menu" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xl leading-none">×</button>
          </div>
          <nav className="mt-6 space-y-1" aria-label="Menu mobile">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-medium ${active(n.href) ? "bg-white text-[#0E1B30]" : "text-white/85 hover:bg-white/10"}`}>
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10"><n.icon size={18} /></span>
                {n.label}
                <IconArrowRight size={15} className="ml-auto opacity-50" />
              </Link>
            ))}
            <div className="rounded-xl">
              <button type="button" onClick={() => setMobileCerita((v) => !v)} aria-expanded={mobileCerita}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-medium text-white/85 hover:bg-white/10">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10"><IconBook size={18} /></span>
                Cerita
                <IconChevronDown size={15} className={`ml-auto transition-transform ${mobileCerita ? "rotate-180" : ""}`} />
              </button>
              {mobileCerita && (
                <div className="ml-6 space-y-1 border-l border-white/15 pl-3">
                  {CERITA.map((c) => (
                    <Link key={c.href} href={c.href} onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-white/80 hover:bg-white/10">
                      <c.icon size={16} /> {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>
          <Link href="/#spmb" onClick={() => setMobileOpen(false)}
            className="mt-6 flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0F2C57]">
            Info SPMB <IconArrowRight size={16} />
          </Link>
          <p className="mt-6 text-center text-xs text-white/50">Mendidik dengan hati sejak 1998</p>
        </div>
      </header>
    </>
  );
}

export { IconHeartHandshake, IconPalette, IconSparkles, IconUsers };
