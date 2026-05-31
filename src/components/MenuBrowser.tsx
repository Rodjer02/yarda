"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Menu } from "@/lib/types";
import CategorySection from "./CategorySection";
import { categoryIcon } from "@/lib/icons";

type Props = {
  menu: Menu;
};

type SectionKey = "main" | "bar";

// какие категории относятся к барному меню
const BAR_IDS = new Set(["k-pivu", "napitki", "chay", "kofe", "kokteyli", "bezalk"]);

const SECTIONS: { key: SectionKey; label: string; photo: string }[] = [
  { key: "main", label: "Основное меню", photo: "/menu_photos/pizza.jpg" },
  { key: "bar", label: "Барное меню", photo: "/menu_photos/kokteyli.jpg" },
];

export default function MenuBrowser({ menu }: Props) {
  const [section, setSection] = useState<SectionKey>("main");
  const [activeId, setActiveId] = useState<string>("");
  const containerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  const visible = useMemo(
    () =>
      menu.categories.filter((c) =>
        section === "bar" ? BAR_IDS.has(c.id) : !BAR_IDS.has(c.id),
      ),
    [menu.categories, section],
  );

  useEffect(() => {
    setActiveId(visible[0]?.id ?? "");
  }, [visible]);

  // reveal секций
  useEffect(() => {
    const nodes = containerRef.current?.querySelectorAll(".reveal");
    if (!nodes) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [visible]);

  // scroll-spy
  useEffect(() => {
    const sections = containerRef.current?.querySelectorAll("section[id]");
    if (!sections) return;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (vis[0]) setActiveId(vis[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [visible]);

  // активный чип в зоне видимости ленты
  useEffect(() => {
    const btn = navRef.current?.querySelector<HTMLElement>(
      `[data-cat="${activeId}"]`,
    );
    btn?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [activeId]);

  const goto = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const switchSection = (key: SectionKey) => {
    setSection(key);
    document.getElementById("menu-start")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="menu-start">
      {/* переключатель Основное / Барное */}
      <div className="mx-auto max-w-6xl px-5 pb-4 sm:px-8">
        <div className="flex gap-4">
          {SECTIONS.map((s) => {
            const active = section === s.key;
            return (
              <button
                key={s.key}
                onClick={() => switchSection(s.key)}
                className={`group relative flex-1 overflow-hidden rounded-2xl text-left transition-all ${
                  active ? "ring-2 ring-gold" : "ring-1 ring-line opacity-80 hover:opacity-100"
                }`}
              >
                <div
                  className="h-28 w-full sm:h-32"
                  style={{
                    backgroundImage: `url('${s.photo}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <span className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />
                <span
                  className={`absolute bottom-2 left-3 font-serif text-lg ${
                    active ? "text-cream" : "text-cream/90"
                  }`}
                >
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* sticky-лента категорий */}
      <div className="sticky top-0 z-20 border-b border-line bg-cream/90 backdrop-blur supports-backdrop-filter:bg-cream/70">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <nav ref={navRef} className="cat-nav flex gap-2 overflow-x-auto">
            {visible.map((cat) => {
              const active = activeId === cat.id;
              const Icon = categoryIcon(cat.id);
              return (
                <button
                  key={cat.id}
                  data-cat={cat.id}
                  onClick={() => goto(cat.id)}
                  className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition-all duration-300 ${
                    active
                      ? "bg-olive text-cream shadow-sm"
                      : "bg-card text-olive-soft ring-1 ring-line hover:ring-gold"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {cat.name}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <div
        key={section}
        ref={containerRef}
        className="tab-enter mx-auto max-w-6xl divide-y divide-line px-5 sm:px-8"
      >
        {visible.map((cat, idx) => (
          <CategorySection key={cat.id} cat={cat} index={idx} />
        ))}
      </div>
    </div>
  );
}
