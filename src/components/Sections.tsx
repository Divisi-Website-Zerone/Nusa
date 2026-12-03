import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";

// Kepala halaman split: judul kiri, deskripsi kanan (menumpuk di HP).
export function SplitHead({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
      <h1 className="whitespace-nowrap text-[clamp(30px,5vw,64px)] font-medium leading-[1.05]">{title}</h1>
      <p className="max-w-[520px] text-[15px] leading-relaxed text-[var(--muted)] lg:shrink-0">{desc}</p>
    </div>
  );
}

export function SectionHead({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="mb-8 flex flex-col gap-4 lg:mb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
      <h2 className="text-[clamp(30px,4vw,48px)] font-medium leading-[1.1]">{title}</h2>
      <p className="max-w-[520px] text-[15px] leading-relaxed text-[var(--muted)] lg:shrink-0">{desc}</p>
    </div>
  );
}

export function CtaRow({ title, desc, primary, primaryHref, secondary, secondaryHref }: {
  title: string; desc: string; primary: string; primaryHref: string; secondary?: string; secondaryHref?: string;
}) {
  return (
    <div className="mt-20 rounded-[28px] bg-nusa px-7 py-10 text-center text-white sm:px-12">
      <h2 className="text-3xl font-medium sm:text-4xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-xl text-[15px] text-white/80">{desc}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href={primaryHref} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0F2C57]">{primary} <IconArrowRight size={16} /></Link>
        {secondary && <Link href={secondaryHref ?? "#"} className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white">{secondary}</Link>}
      </div>
    </div>
  );
}

export function Wrap({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-[97%] max-w-[1448px] px-5 lg:w-[96%] lg:px-8 ${className}`}>{children}</div>;
}
