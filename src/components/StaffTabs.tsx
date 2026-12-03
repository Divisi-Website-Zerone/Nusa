"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { STAFF_TABS } from "@/data/site";

// Tab Guru & Staf + floating dock di HP (muncul setelah tab asli ter-scroll ke atas).
export default function StaffTabs() {
  const [tab, setTab] = useState<string>("guru");
  const [dockVisible, setDockVisible] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const current = STAFF_TABS.find((t) => t.id === tab) ?? STAFF_TABS[0];

  const activate = useCallback((id: string) => setTab(id), []);

  useEffect(() => {
    const update = () => {
      const list = listRef.current, sec = sectionRef.current;
      if (!list || !sec) return;
      const listBottom = list.getBoundingClientRect().bottom;
      const secBottom = sec.getBoundingClientRect().bottom;
      setDockVisible(listBottom < 76 && secBottom > window.innerHeight - 60);
    };
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const idx = STAFF_TABS.findIndex((t) => t.id === tab);
    if (e.key === "ArrowRight") activate(STAFF_TABS[(idx + 1) % STAFF_TABS.length].id);
    if (e.key === "ArrowLeft") activate(STAFF_TABS[(idx - 1 + STAFF_TABS.length) % STAFF_TABS.length].id);
    if (e.key === "Home") activate(STAFF_TABS[0].id);
    if (e.key === "End") activate(STAFF_TABS[STAFF_TABS.length - 1].id);
  };

  const tabButtons = (inDock: boolean) => (
    <div role="tablist" aria-label="Guru dan staf" onKeyDown={onKeyDown}
      className={`flex ${inDock ? "gap-1" : "flex-nowrap gap-1 rounded-full bg-[var(--surface2)] p-1.5"}`}>
      {STAFF_TABS.map((t) => (
        <button key={t.id} type="button" role="tab" aria-selected={tab === t.id}
          onClick={() => activate(t.id)}
          className={`flex-1 whitespace-nowrap rounded-full px-3 py-2.5 text-[12.5px] font-medium transition max-[360px]:text-[11.5px] ${
            tab === t.id
              ? "bg-nusa text-white shadow"
              : inDock ? "text-white/70 hover:text-white" : "text-[var(--muted)] hover:text-[var(--text)]"
          }`}>
          {t.label}
        </button>
      ))}
    </div>
  );

  return (
    <div ref={sectionRef}>
      <div ref={listRef} className="mx-auto max-w-xl">{tabButtons(false)}</div>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {Array.from({ length: current.count }, (_, i) => (
          <article key={`${current.id}-${i}`} className="group overflow-hidden rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-2 transition hover:-translate-y-1">
            <div className="flex aspect-[5/4] items-center justify-center rounded-[18px] bg-gradient-to-b from-nusa/10 to-nusa/25 text-4xl font-semibold text-nusa dark:from-white/5 dark:to-white/10 dark:text-accent">
              {current.initial}
            </div>
            <div className="px-3 pb-3 pt-4">
              <h3 className="text-base font-medium leading-snug sm:text-lg">{current.prefix} {i + 1}</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">Jabatan</p>
            </div>
          </article>
        ))}
      </div>
      {dockVisible && (
        <div className="fixed bottom-[calc(20px+env(safe-area-inset-bottom))] left-1/2 z-40 w-[88%] max-w-sm -translate-x-1/2 rounded-full border border-white/15 bg-[#0B1B38]/85 p-1.5 shadow-[0_16px_40px_rgba(5,13,29,0.45)] backdrop-blur-xl lg:hidden">
          {tabButtons(true)}
        </div>
      )}
    </div>
  );
}
