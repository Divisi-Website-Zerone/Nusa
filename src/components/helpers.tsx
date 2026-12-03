"use client";

import { useEffect } from "react";
import {
  IconActivity, IconBook2, IconBriefcase, IconFlask, IconHeart, IconMessage,
  IconMicroscope, IconMusic, IconPalette, IconSearch, IconSparkles, IconSun,
  IconTrophy, IconUsers, IconMicrophone,
} from "@tabler/icons-react";

// Ikon kecil di depan item list program (Tabler, sesuai konteks tiap item).
export function ProgramIcon({ name, size = 15 }: { name: string; size?: number }) {
  const props = { size, "aria-hidden": true };
  switch (name) {
    case "flask": return <IconFlask {...props} />;
    case "briefcase": return <IconBriefcase {...props} />;
    case "search-check": return <IconSearch {...props} />;
    case "chat": return <IconMessage {...props} />;
    case "heart": return <IconHeart {...props} />;
    case "users": return <IconUsers {...props} />;
    case "music": return <IconMusic {...props} />;
    case "palette": return <IconPalette {...props} />;
    case "mic": return <IconMicrophone {...props} />;
    case "trophy": return <IconTrophy {...props} />;
    case "sun": return <IconSun {...props} />;
    case "activity": return <IconActivity {...props} />;
    case "book": return <IconBook2 {...props} />;
    case "sparkles": return <IconSparkles {...props} />;
    default: return <IconMicroscope {...props} />;
  }
}

// Lenis (smooth scroll, bundle lokal) + reveal on scroll. Gagal load = fallback native.
export function SiteEffects() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    let lenis: { destroy: () => void; raf: (t: number) => void } | null = null;
    let raf = 0;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      import("lenis").then((m) => {
        const Lenis = m.default;
        lenis = new Lenis({ duration: 1.15 }) as unknown as { destroy: () => void; raf: (t: number) => void };
        const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
        raf = requestAnimationFrame(loop);
      }).catch(() => { /* fallback: scroll native */ });
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => { lenis?.destroy(); cancelAnimationFrame(raf); io.disconnect(); };
  }, []);
  return null;
}
