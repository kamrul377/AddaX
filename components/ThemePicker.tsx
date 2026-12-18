// "use client";
// import { useEffect, useRef, useState } from "react";
// import { Check, ChevronDown } from "lucide-react";

// const KEY = "addax-theme";

// const THEMES = [
//   { id: "midnight", name: "Midnight", from: "#7457f5", to: "#4da8ff", bg: "#0a0e24" },
//   { id: "ocean", name: "Ocean", from: "#0ea5e9", to: "#14b8a6", bg: "#06121c" },
//   { id: "sunset", name: "Sunset", from: "#f97316", to: "#ec4899", bg: "#140a0c" },
//   { id: "forest", name: "Forest", from: "#16a34a", to: "#0d9488", bg: "#08120c" },
//   { id: "rose", name: "Rose", from: "#f43f5e", to: "#a855f7", bg: "#120910" },
//   { id: "graphite", name: "Graphite", from: "#52525b", to: "#71717a", bg: "#0a0a0b" },
// ];

// const gradient = (t: { from: string; to: string }) => `linear-gradient(135deg, ${t.from}, ${t.to})`;

// export default function ThemePicker() {
//   const [theme, setTheme] = useState("midnight");
//   const [open, setOpen] = useState(false);
//   const box = useRef<HTMLDivElement>(null);

//   // Pick up the theme already applied by the inline script in layout.tsx
//   useEffect(() => {
//     const t = document.documentElement.dataset.theme;
//     if (t && THEMES.some((x) => x.id === t)) setTheme(t);
//   }, []);

//   // Close on outside click or Escape
//   useEffect(() => {
//     if (!open) return;
//     const away = (e: PointerEvent) => {
//       if (!box.current?.contains(e.target as Node)) setOpen(false);
//     };
//     const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
//     document.addEventListener("pointerdown", away);
//     document.addEventListener("keydown", esc);
//     return () => {
//       document.removeEventListener("pointerdown", away);
//       document.removeEventListener("keydown", esc);
//     };
//   }, [open]);

//   const pick = (id: string) => {
//     const t = THEMES.find((x) => x.id === id);
//     if (!t) return;
//     setTheme(id);
//     document.documentElement.dataset.theme = id;
//     document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t.bg);
//     try {
//       localStorage.setItem(KEY, id);
//     } catch {}
//     setOpen(false);
//   };

//   const current = THEMES.find((t) => t.id === theme) ?? THEMES[0];

//   return (
//     <div ref={box} className="relative">
//       <button
//         onClick={() => setOpen((o) => !o)}
//         aria-haspopup="menu"
//         aria-expanded={open}
//         aria-label="Change theme"
//         className="flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 pl-1.5 pr-2 text-xs text-mist hover:text-white"
//       >
//         <span className="h-5 w-5 rounded-full border border-white/20" style={{ background: gradient(current) }} />
//         <span className="hidden sm:inline">{current.name}</span>
//         <ChevronDown size={14} className={open ? "rotate-180" : ""} />
//       </button>

//       {open && (
//         <div
//           role="menu"
//           className="absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-white/10 bg-panel p-3 shadow-2xl"
//         >
//           <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-mist">Theme</p>
//           <div className="grid grid-cols-3 gap-1.5">
//             {THEMES.map((t) => {
//               const active = t.id === theme;
//               return (
//                 <button
//                   key={t.id}
//                   role="menuitemradio"
//                   aria-checked={active}
//                   onClick={() => pick(t.id)}
//                   className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 text-[11px] ${
//                     active ? "border-white/30 bg-white/10" : "border-transparent hover:bg-white/5"
//                   }`}
//                 >
//                   <span
//                     className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white"
//                     style={{ background: gradient(t) }}
//                   >
//                     {active && <Check size={16} />}
//                   </span>
//                   {t.name}
//                 </button>
//               );
//             })}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }




"use client";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Moon, Sun } from "lucide-react";

const KEY = "addax-theme";
const MODE_KEY = "addax-theme-mode";

type Mode = "dark" | "light";

const THEMES = [
  { id: "midnight", name: "Midnight", from: "#7457f5", to: "#4da8ff", darkBg: "#0a0e24", lightBg: "#f5f6ff", mode: "dark" as Mode },
  { id: "ocean", name: "Ocean", from: "#0ea5e9", to: "#14b8a6", darkBg: "#06121c", lightBg: "#f1fafc", mode: "dark" as Mode },
  { id: "sunset", name: "Sunset", from: "#f97316", to: "#ec4899", darkBg: "#140a0c", lightBg: "#fff6f8", mode: "dark" as Mode },
  { id: "forest", name: "Forest", from: "#16a34a", to: "#0d9488", darkBg: "#08120c", lightBg: "#f2fbf6", mode: "dark" as Mode },
  { id: "rose", name: "Rose", from: "#f43f5e", to: "#a855f7", darkBg: "#120910", lightBg: "#fdf4fa", mode: "dark" as Mode },
  { id: "graphite", name: "Graphite", from: "#52525b", to: "#71717a", darkBg: "#0a0a0b", lightBg: "#f6f6f7", mode: "dark" as Mode },
  { id: "light", name: "Light", from: "#6366f1", to: "#0ea5e9", darkBg: "#0b1020", lightBg: "#f8fafc", mode: "light" as Mode },
];

const gradient = (t: { from: string; to: string }) => `linear-gradient(135deg, ${t.from}, ${t.to})`;

export default function ThemePicker() {
  const [theme, setTheme] = useState("midnight");
  const [mode, setMode] = useState<Mode>("dark");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // Pick up theme & mode already applied by the inline script in layout.tsx
  useEffect(() => {
    const html = document.documentElement;
    const t = html.dataset.theme;
    const m = html.dataset.mode as Mode | undefined;
    if (t && THEMES.some((x) => x.id === t)) setTheme(t);
    if (m === "light" || m === "dark") setMode(m);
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

  const applyDom = (themeId: string, nextMode: Mode) => {
    const t = THEMES.find((x) => x.id === themeId) ?? THEMES[0];
    const html = document.documentElement;
    html.dataset.theme = t.id;
    html.dataset.mode = nextMode;
    html.classList.toggle("dark", nextMode === "dark");

    const bg = nextMode === "light" ? t.lightBg : t.darkBg;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);

    try {
      localStorage.setItem(KEY, t.id);
      localStorage.setItem(MODE_KEY, nextMode);
    } catch { }
  };

  const pickTheme = (id: string) => {
    const t = THEMES.find((x) => x.id === id);
    if (!t) return;
    const nextMode: Mode = id === "light" ? "light" : mode;
    setTheme(id);
    setMode(nextMode);
    applyDom(id, nextMode);
    setOpen(false);
  };

  const switchMode = (nextMode: Mode) => {
    const nextTheme = nextMode === "light" && theme === "midnight" ? "light" : theme;
    setMode(nextMode);
    setTheme(nextTheme);
    applyDom(nextTheme, nextMode);
  };

  const current = THEMES.find((t) => t.id === theme) ?? THEMES[0];
  const isLight = mode === "light";

  return (
    <div ref={box} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Change theme"
        className={`flex h-9 items-center gap-1.5 rounded-full border pl-1.5 pr-2 text-xs ${isLight
          ? "border-slate-900/15 bg-slate-900/5 text-slate-800 hover:text-slate-950"
          : "border-white/10 bg-white/5 text-mist hover:text-white"
          }`}
      >
        <span
          className={`h-5 w-5 rounded-full border ${isLight ? "border-slate-900/15" : "border-white/20"}`}
          style={{ background: gradient(current) }}
        />
        <span className="hidden sm:inline">{current.name}</span>
        <ChevronDown size={14} className={open ? "rotate-180" : ""} />
      </button>

      {open && (
        <div
          role="menu"
          className={`absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border p-3 shadow-2xl ${isLight
            ? "border-slate-900/10 bg-white text-slate-900"
            : "border-white/10 bg-panel text-white"
            }`}
        >
          <div className="mb-2.5 flex items-center justify-between">
            <p className={`text-[11px] font-semibold uppercase tracking-widest ${isLight ? "text-slate-500" : "text-mist"}`}>
              Theme
            </p>
            <div className={`flex rounded-lg p-0.5 ${isLight ? "bg-slate-100" : "bg-white/5"}`}>
              <button
                type="button"
                onClick={() => switchMode("light")}
                className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] ${mode === "light"
                  ? "bg-white text-slate-900 shadow-sm"
                  : isLight ? "text-slate-600" : "text-mist hover:text-white"
                  }`}
              >
                <Sun size={12} /> Light
              </button>
              <button
                type="button"
                onClick={() => switchMode("dark")}
                className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] ${mode === "dark"
                  ? "bg-white/15 text-white"
                  : "text-slate-600 hover:text-slate-900"
                  }`}
              >
                <Moon size={12} /> Dark
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {THEMES.map((t) => {
              const active = t.id === theme;
              return (
                <button
                  key={t.id}
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => pickTheme(t.id)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 text-[11px] ${active
                    ? isLight
                      ? "border-slate-900/25 bg-slate-900/5"
                      : "border-white/30 bg-white/10"
                    : isLight
                      ? "border-transparent hover:bg-slate-900/5"
                      : "border-transparent hover:bg-white/5"
                    }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border text-white ${isLight ? "border-slate-900/15" : "border-white/20"
                      }`}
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