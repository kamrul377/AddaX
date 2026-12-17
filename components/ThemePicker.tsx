"use client";
import { useEffect, useState } from "react";
import { Check, Palette } from "lucide-react";

const KEY = "addax-theme";

const THEMES = [
  { id: "midnight", name: "Midnight", from: "#7457f5", to: "#4da8ff", bg: "#0a0e24" },
  { id: "ocean", name: "Ocean", from: "#0ea5e9", to: "#14b8a6", bg: "#06121c" },
  { id: "sunset", name: "Sunset", from: "#f97316", to: "#ec4899", bg: "#140a0c" },
  { id: "forest", name: "Forest", from: "#16a34a", to: "#0d9488", bg: "#08120c" },
  { id: "rose", name: "Rose", from: "#f43f5e", to: "#a855f7", bg: "#120910" },
  { id: "graphite", name: "Graphite", from: "#52525b", to: "#71717a", bg: "#0a0a0b" },
];

export default function ThemePicker() {
  const [theme, setThemeState] = useState("midnight");
  const [open, setOpen] = useState(false);

  // Pick up the theme already applied by the inline script in layout.tsx
  useEffect(() => {
    const t = document.documentElement.dataset.theme;
    if (t && THEMES.some((x) => x.id === t)) setThemeState(t);
  }, []);

  const pick = (id: string) => {
    const t = THEMES.find((x) => x.id === id);
    if (!t) return;
    setThemeState(id);
    document.documentElement.dataset.theme = id;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t.bg);
    try {
      localStorage.setItem(KEY, id);
    } catch {}
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Change theme"
        aria-expanded={open}
        title="Change theme"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-mist hover:text-white"
      >
        <Palette size={16} />
      </button>

      {open && (
        <>
          {/* click outside to close */}
          <button aria-hidden tabIndex={-1} className="fixed inset-0 z-40 cursor-default" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-2xl border border-white/10 bg-panel p-1.5 shadow-xl">
            <p className="px-2.5 pb-1 pt-1.5 text-[11px] font-semibold uppercase tracking-widest text-mist">Theme</p>
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => pick(t.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left text-sm hover:bg-white/10 ${
                  theme === t.id ? "bg-white/10" : ""
                }`}
              >
                <span
                  className="h-5 w-5 shrink-0 rounded-full border border-white/20"
                  style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to})` }}
                />
                <span className="flex-1">{t.name}</span>
                {theme === t.id && <Check size={14} className="text-emerald-400" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}