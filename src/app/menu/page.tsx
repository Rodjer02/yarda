import Link from "next/link";
import type { Metadata } from "next";
import { FaArrowLeft } from "react-icons/fa6";
import MenuBrowser from "@/components/MenuBrowser";
import ScrollTopButton from "@/components/ScrollTopButton";
import { menu, config } from "@/lib/data";

export const metadata: Metadata = {
  title: `${config.name} — меню`,
  description: `Меню ${config.name}: блюда, напитки, цены.`,
};

export default function MenuPage() {
  return (
    <>
      <header
        id="top"
        className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8"
      >
        <Link
          href="/"
          className="flex items-center gap-1.5 rounded-full bg-card px-4 py-2 text-sm font-medium text-olive shadow-sm ring-1 ring-line transition-colors hover:text-gold"
        >
          <FaArrowLeft className="h-3.5 w-3.5" /> На главную
        </Link>
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-gold sm:text-xs sm:tracking-[0.35em]">
          {config.tagline} · {config.name}
        </p>
      </header>

      <main className="flex-1">
        <MenuBrowser menu={menu} />
      </main>

      <ScrollTopButton />
    </>
  );
}
