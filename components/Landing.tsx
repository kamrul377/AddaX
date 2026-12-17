import { ArrowRight, EyeOff, Mic, MessageCircle, ShieldCheck, Smile } from "lucide-react";
import Orbs from "./Orbs";
import ThemePicker from "./ThemePicker";

const STEPS = [
  { title: "Press start", text: "There’s no account or name to give." },
  { title: "Get paired", text: "You’re matched with one random person." },
  { title: "Start talking", text: "Send text or 30-second voice messages. Press Next any time." },
];

const FEATURES = [
  { icon: EyeOff, label: "100% anonymous" },
  { icon: MessageCircle, label: "Text chat" },
  { icon: Mic, label: "Voice messages" },
  { icon: Smile, label: "Replies & reactions" },
];

export default function Landing({ onStart, online = 0 }: { onStart: () => void; online?: number }) {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      {/* Background glow (static) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-violet opacity-30 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-blue opacity-20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-violet opacity-20 blur-3xl" />
      </div>

      <main className="relative mx-auto flex min-h-dvh max-w-xl flex-col gap-14 px-6 pb-10 pt-[max(2rem,env(safe-area-inset-top))]">
        {/* Top bar (relative z-20 keeps the theme dropdown above the content) */}
        <header className="relative z-20 flex items-center justify-between">
          <p className="flex items-center gap-2 text-lg font-bold tracking-tight">
            <Orbs size="h-7 w-7" />
            AddaX
          </p>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-mist backdrop-blur">
              Anonymous chat
            </span>
            <ThemePicker />
          </div>
        </header>

        {/* Hero */}
        <section className="my-auto">
          {online > 0 && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-sm text-emerald-300 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="font-semibold">{online}</span> {online === 1 ? "person" : "people"} online now
            </p>
          )}

          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">
            Talk to{" "}
            <span className="bg-gradient-to-r from-violet to-blue bg-clip-text text-transparent">Someone New.</span>
          </h1>
          <p className="mt-5 text-lg text-mist">Meet strangers. Share thoughts. Stay anonymous.</p>

          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <button
              onClick={onStart}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet to-blue px-10 py-4 text-lg font-bold text-white shadow-lg shadow-violet/30 sm:w-auto"
            >
              Start Adda
              <ArrowRight size={20} />
            </button>
            <p className="text-sm text-mist">Free · No sign-up</p>
          </div>

          {/* Feature chips */}
          <ul className="mt-8 flex flex-wrap gap-2">
            {FEATURES.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm backdrop-blur"
              >
                <Icon size={14} className="text-mist" />
                {label}
              </li>
            ))}
          </ul>
        </section>

        {/* How it works */}
        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-mist">How it works</h2>
          <ol className="grid gap-3">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-panel/60 p-4 backdrop-blur"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet to-blue text-sm font-bold">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{s.title}</p>
                  <p className="text-sm text-mist">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Privacy note */}
        <footer className="flex gap-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-mist">
          <ShieldCheck size={18} className="mt-0.5 shrink-0 text-emerald-400" />
          <p>
            No chat history is saved. Your network still sees connection data such as your IP address, so don’t share
            personal details.
          </p>
        </footer>
      </main>
    </div>
  );
}