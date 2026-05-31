"use client";

import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  // показывать, когда верхний якорь (#top) ушёл из вида
  useEffect(() => {
    const top = document.getElementById("top");
    if (!top) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 },
    );
    io.observe(top);
    return () => io.disconnect();
  }, []);

  return (
    <button
      type="button"
      aria-label="Наверх"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-5 left-4 z-30 flex items-center gap-2 rounded-full bg-olive px-4 py-3 text-sm font-medium text-cream shadow-lg ring-4 ring-cream/70 transition-all duration-300 hover:scale-105 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <FaArrowUp className="h-4 w-4" /> Наверх
    </button>
  );
}
