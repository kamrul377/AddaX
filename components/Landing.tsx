// import { ArrowRight, EyeOff, MessageCircle, Mic, ShieldCheck, Smile } from "lucide-react";
// import Orbs from "./Orbs";
// import ThemePicker from "./ThemePicker";

// const FEATURES = [
//   { icon: EyeOff, label: "Anonymous" },
//   { icon: MessageCircle, label: "Text" },
//   { icon: Mic, label: "Voice" },
//   { icon: Smile, label: "Reactions" },
// ];

// const STEPS = [
//   { title: "Start", text: "No account needed." },
//   { title: "Get paired", text: "One random person." },
//   { title: "Chat", text: "Press Next any time." },
// ];

// export default function Landing({ onStart, online = 0 }: { onStart: () => void; online?: number }) {
//   return (
//     <div className="relative min-h-dvh overflow-hidden">
//       {/* One soft glow (static) */}
//       <div aria-hidden className="pointer-events-none absolute inset-0">
//         <div className="absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-violet opacity-25 blur-3xl" />
//       </div>

//       <main className="relative mx-auto flex min-h-dvh max-w-xl flex-col gap-10 px-6 pb-8 pt-[max(1.5rem,env(safe-area-inset-top))]">
//         {/* Top bar (relative z-20 keeps the theme dropdown on top) */}
//         <header className="relative z-20 flex items-center justify-between">
//           <p className="flex items-center gap-2 text-lg font-bold tracking-tight">
//             <Orbs size="h-7 w-7" />
//             AddaX
//           </p>
//           <ThemePicker />
//         </header>

//         {/* Hero */}
//         <section className="my-auto text-center">
//           {online > 0 && (
//             <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-mist">
//               <span className="h-2 w-2 rounded-full bg-emerald-400" />
//               {online} online
//             </p>
//           )}

//           <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
//             Talk to{" "}
//             <span className="bg-gradient-to-r from-violet to-blue bg-clip-text text-transparent">someone new.</span>
//           </h1>
//           <p className="mt-4 text-mist">Anonymous 1-to-1 chat.</p>

//           <button
//             onClick={onStart}
//             className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet to-blue px-10 py-4 text-lg font-bold text-white sm:w-auto"
//           >
//             Start Adda
//             <ArrowRight size={20} />
//           </button>

//           {/* Feature chips */}
//           <ul className="mt-6 flex flex-wrap justify-center gap-2">
//             {FEATURES.map(({ icon: Icon, label }) => (
//               <li
//                 key={label}
//                 className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-mist"
//               >
//                 <Icon size={12} />
//                 {label}
//               </li>
//             ))}
//           </ul>
//         </section>

//         {/* How it works */}
//         <section>
//           <ol className="grid grid-cols-3 gap-2">
//             {STEPS.map((s, i) => (
//               <li key={s.title} className="rounded-2xl border border-white/10 bg-panel/60 p-3 text-center">
//                 <span className="mx-auto mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet to-blue text-xs font-bold text-white">
//                   {i + 1}
//                 </span>
//                 <p className="text-sm font-semibold">{s.title}</p>
//                 <p className="mt-0.5 text-xs text-mist">{s.text}</p>
//               </li>
//             ))}
//           </ol>
//         </section>

//         <p className="flex items-center justify-center gap-1.5 text-center text-xs text-mist">
//           <ShieldCheck size={14} className="shrink-0" />
//           No history saved. Don’t share personal details.
//         </p>
//       </main>
//     </div>
//   );
// }








import {
  ArrowRight,
  EyeOff,
  MessageCircle,
  Mic,
  ShieldCheck,
  Smile,
} from "lucide-react";
import Orbs from "./Orbs";
import ThemePicker from "./ThemePicker";

const FEATURES = [
  { icon: EyeOff, label: "Anonymous" },
  { icon: MessageCircle, label: "Text" },
  { icon: Mic, label: "Voice" },
  { icon: Smile, label: "Reactions" },
];

const STEPS = [
  { title: "Start", text: "No account needed." },
  { title: "Get paired", text: "One random person." },
  { title: "Chat", text: "Press Next any time." },
];

export default function Landing({
  onStart,
  online = 0,
}: {
  onStart: () => void;
  online?: number;
}) {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      {/* Background glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-violet opacity-25 blur-3xl" />
      </div>

      <main className="relative mx-auto flex min-h-dvh max-w-xl flex-col gap-10 px-6 pb-8 pt-[max(1.5rem,env(safe-area-inset-top))]">

        {/* Top bar */}
        <header className="relative z-20 flex items-center justify-between">
          <p className="flex items-center gap-2 text-lg font-bold tracking-tight">
            <Orbs size="h-7 w-7" />
            AddaX
          </p>
          <ThemePicker />
        </header>

        {/* Hero */}
        <section className="my-auto text-center">
          {online > 0 && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-mist">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {online} online
            </p>
          )}

          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Talk to{" "}
            <span className="bg-gradient-to-r from-violet to-blue bg-clip-text text-transparent">
              someone new.
            </span>
          </h1>

          <p className="mt-4 text-mist">
            Anonymous 1-to-1 chat.
          </p>

          <button
            onClick={onStart}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet to-blue px-10 py-4 text-lg font-bold text-white sm:w-auto"
          >
            Start Adda
            <ArrowRight size={20} />
          </button>

          {/* Feature chips */}
          <ul className="mt-6 flex flex-wrap justify-center gap-2">
            {FEATURES.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-mist"
              >
                <Icon size={12} />
                {label}
              </li>
            ))}
          </ul>
        </section>

        {/* How it works */}
        <section>
          <ol className="grid grid-cols-3 gap-2">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className="rounded-2xl border border-white/10 bg-panel/60 p-3 text-center"
              >
                <span className="mx-auto mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet to-blue text-xs font-bold text-white">
                  {i + 1}
                </span>
                <p className="text-sm font-semibold">{s.title}</p>
                <p className="mt-0.5 text-xs text-mist">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <p className="flex items-center justify-center gap-1.5 text-center text-xs text-mist">
          <ShieldCheck size={14} className="shrink-0" />
          No history saved. Don’t share personal details.
        </p>
      </main>

      {/* SEO Content - Below the existing landing design */}
      <section
        className="relative mx-auto max-w-3xl px-6 pb-16 pt-8"
        aria-label="About AddaX anonymous chat"
      >
        <div className="border-t border-white/10 pt-10">
          <h2 className="text-xl font-bold sm:text-2xl">
            CTG Strangers - Anonymous Chat with AddaX
          </h2>

          <p className="mt-4 text-sm leading-7 text-mist">
            Looking for CTG Strangers or Chittagong Strangers?
            AddaX is an anonymous 1-to-1 chat platform where
            you can meet new people through random text and
            voice conversations. No account or registration
            is required to start chatting.
          </p>

          <h2 className="mt-8 text-lg font-semibold sm:text-xl">
            Anonymous Chat in Chittagong and Bangladesh
          </h2>

          <p className="mt-3 text-sm leading-7 text-mist">
            Whether you are searching for CTG Stranger chat,
            Chattogram chat, or a simple way to talk with
            someone new, AddaX offers a simple chatting
            experience. Start a conversation, exchange
            messages, and use voice messaging while keeping
            your identity private.
          </p>

          <h2 className="mt-8 text-lg font-semibold sm:text-xl">
            How Does AddaX Work?
          </h2>

          <p className="mt-3 text-sm leading-7 text-mist">
            Getting started is simple. Open AddaX, start a
            conversation, and get paired with a random person.
            Enjoy anonymous messaging and move to another
            conversation whenever you want.
          </p>
        </div>
      </section>
    </div>
  );
}
