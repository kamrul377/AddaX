"use client";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

const KEY = "addax-theme";

const THEMES = [
  { id: "midnight", name: "Midnight", from: "#7457f5", to: "#4da8ff", bg: "#0a0e24" },
  { id: "ocean", name: "Ocean", from: "#0ea5e9", to: "#14b8a6", bg: "#06121c" },
  { id: "sunset", name: "Sunset", from: "#f97316", to: "#ec4899", bg: "#140a0c" },
  { id: "forest", name: "Forest", from: "#16a34a", to: "#0d9488", bg: "#08120c" },
  { id: "rose", name: "Rose", from: "#f43f5e", to: "#a855f7", bg: "#120910" },
  { id: "graphite", name: "Graphite", from: "#52525b", to: "#71717a", bg: "#0a0a0b" },
];

const gradient = (t: { from: string; to: string }) => `linear-gradient(135deg, ${t.from}, ${t.to})`;

export default function ThemePicker() {
  const [theme, setTheme] = useState("midnight");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // Pick up the theme already applied by the inline script in layout.tsx
  useEffect(() => {
    const t = document.documentElement.dataset.theme;
    if (t && THEMES.some((x) => x.id === t)) setTheme(t);
  }, []);

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const pick = (id: string) => {
    const t = THEMES.find((x) => x.id === id);
    if (!t) return;
    setTheme(id);
    document.documentElement.dataset.theme = id;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t.bg);
    try {
      localStorage.setItem(KEY, id);
    } catch {}
    setOpen(false);
  };

  const current = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  return (
    <div ref={box} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Change theme"
        className="flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 pl-1.5 pr-2 text-xs text-mist hover:text-white"
      >
        <span className="h-5 w-5 rounded-full border border-white/20" style={{ background: gradient(current) }} />
        <span className="hidden sm:inline">{current.name}</span>
        <ChevronDown size={14} className={open ? "rotate-180" : ""} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-white/10 bg-panel p-3 shadow-2xl"
        >
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-mist">Theme</p>
          <div className="grid grid-cols-3 gap-1.5">
            {THEMES.map((t) => {
              const active = t.id === theme;
              return (
                <button
                  key={t.id}
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => pick(t.id)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 text-[11px] ${
                    active ? "border-white/30 bg-white/10" : "border-transparent hover:bg-white/5"
                  }`}
                >
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white"
                    style={{ background: gradient(t) }}
                  >
                    {active && <Check size={16} />}
                  </span>
                  {t.name}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}