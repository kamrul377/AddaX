// // "use client";
// // import { useEffect, useRef, useState } from "react";
// // import { LogOut, Reply, SkipForward, Smile, X } from "lucide-react";
// // import type { useChat } from "@/lib/useChat";
// // import type { Message, ReplyRef } from "@/lib/types";
// // import AudioBubble from "./AudioBubble";
// // import Composer from "./Composer";
// // import Orbs from "./Orbs";

// // const LABEL = {
// //   idle: ["", ""],
// //   searching: ["Finding stranger", "bg-blue animate-pulse"],
// //   connected: ["Connected", "bg-emerald-400"],
// //   left: ["Stranger disconnected", "bg-mist"],
// //   reconnecting: ["Reconnecting", "bg-amber-400 animate-pulse"],
// //   error: ["Connection error", "bg-red-500"],
// // };

// // // Tap one to send it straight away
// // const QUICK_REPLIES = ["Hi 👋", "Hello!", "What's up?", "Kemon acho?", "Tumi ki korcho?", "Where are you from?"];

// // // Must match the list on the server (server/chat.ts)
// // const REACTIONS = ["❤️", "😂", "👍", "😮", "😢", "🔥"];

// // const previewOf = (m: Message) => (m.kind === "text" ? m.text.slice(0, 80) : "🎤 Voice message");

// // export default function Chat({
// //   status,
// //   messages,
// //   notice,
// //   typing,
// //   online,
// //   sendTyping,
// //   start,
// //   exit,
// //   sendText,
// //   sendVoice,
// //   react,
// //   retry,
// // }: ReturnType<typeof useChat>) {
// //   const end = useRef<HTMLDivElement>(null);
// //   const [picker, setPicker] = useState<string | null>(null); // message whose emoji picker is open
// //   const [replyTo, setReplyTo] = useState<ReplyRef | null>(null);

// //   useEffect(() => {
// //     end.current?.scrollIntoView({ block: "end" });
// //   }, [messages, status, typing, replyTo]);

// //   // Drop reply / open picker when the conversation changes
// //   useEffect(() => {
// //     if (status !== "connected") {
// //       setReplyTo(null);
// //       setPicker(null);
// //     }
// //   }, [status]);

// //   const [label, dot] = LABEL[status];
// //   const talking = status === "connected" || status === "left" || messages.length > 0;
// //   const iSentSomething = messages.some((m) => m.mine);
// //   const canAct = status === "connected";

// //   const startReply = (m: Message) => {
// //     setReplyTo({ id: m.id, preview: previewOf(m), mine: m.mine });
// //     setPicker(null);
// //   };

// //   const jumpTo = (id: string) => {
// //     const el = document.getElementById(`msg-${id}`);
// //     el?.scrollIntoView({ behavior: "smooth", block: "center" });
// //     el?.classList.add("ring-2", "ring-white/40");
// //     setTimeout(() => el?.classList.remove("ring-2", "ring-white/40"), 1200);
// //   };

// //   return (
// //     <main className="mx-auto flex h-dvh max-w-2xl flex-col pt-[env(safe-area-inset-top)]">
// //       <header className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-2">
// //         <div className="min-w-0">
// //           <h1 className="font-semibold">AddaX</h1>
// //           <p role="status" className="flex items-center gap-2 text-xs text-mist">
// //             <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
// //             {label}
// //             {status !== "idle" && online > 0 && <span className="text-emerald-400">· {online} online</span>}
// //           </p>
// //         </div>
// //         <div className="flex gap-2">
// //           {/* Disabled while searching, so repeated clicks do nothing */}
// //           <button
// //             onClick={start}
// //             disabled={status === "searching" || status === "reconnecting"}
// //             className="btn primary !py-2"
// //           >
// //             <SkipForward size={16} />
// //             Next
// //           </button>
// //           <button onClick={exit} className="btn quiet !py-2">
// //             <LogOut size={16} />
// //             Exit
// //           </button>
// //         </div>
// //       </header>

// //       <section aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
// //         {!talking && (
// //           <div className="m-auto flex flex-col items-center gap-6 text-center">
// //             <Orbs searching={status === "searching" || status === "reconnecting"} />
// //             <div className="flex flex-col gap-1">
// //               <p>
// //                 {status === "error"
// //                   ? notice
// //                   : status === "reconnecting"
// //                   ? "Reconnecting…"
// //                   : "Finding someone for you..."}
// //               </p>
// //               {status === "searching" && online > 0 && (
// //                 <p className="text-sm text-mist">{online} people online now</p>
// //               )}
// //             </div>
// //             <button onClick={status === "error" ? start : exit} className="btn quiet">
// //               {status === "error" ? "Try again" : "Cancel"}
// //             </button>
// //           </div>
// //         )}

// //         {/* Default quick messages, hidden after you send your first message */}
// //         {status === "connected" && !messages.length && (
// //           <div className="m-auto flex flex-col items-center gap-4 text-center">
// //             <p className="text-mist">You’re connected. Say hello.</p>
// //             <div className="flex flex-wrap justify-center gap-2">
// //               {QUICK_REPLIES.map((q) => (
// //                 <button
// //                   key={q}
// //                   onClick={() => sendText(q)}
// //                   className="rounded-full border border-white/15 bg-panel px-4 py-2 text-sm transition hover:border-white/30 active:scale-95"
// //                 >
// //                   {q}
// //                 </button>
// //               ))}
// //             </div>
// //           </div>
// //         )}

// //         {/* If the stranger spoke first, keep the chips available until you reply */}
// //         {status === "connected" && messages.length > 0 && !iSentSomething && (
// //           <div className="flex flex-wrap justify-center gap-2">
// //             {QUICK_REPLIES.slice(0, 4).map((q) => (
// //               <button
// //                 key={q}
// //                 onClick={() => sendText(q)}
// //                 className="rounded-full border border-white/15 bg-panel px-3 py-1.5 text-xs transition hover:border-white/30 active:scale-95"
// //               >
// //                 {q}
// //               </button>
// //             ))}
// //           </div>
// //         )}

// //         {messages.map((m) => {
// //           const mineReaction = m.reactions?.mine;
// //           const theirReaction = m.reactions?.theirs;
// //           const hasReaction = Boolean(mineReaction || theirReaction);
// //           const showActions = canAct && m.delivery !== "failed";

// //           return (
// //             <div
// //               key={m.id}
// //               className={`flex max-w-[90%] flex-col ${m.mine ? "items-end self-end" : "items-start self-start"}`}
// //             >
// //               {/* Bubble + action icons side by side */}
// //               <div className={`flex items-center gap-1.5 ${m.mine ? "flex-row-reverse" : ""}`}>
// //                 <div
// //                   id={`msg-${m.id}`}
// //                   className={`relative min-w-0 rounded-2xl px-4 py-2.5 transition ${
// //                     m.mine ? "rounded-br-sm bg-violet" : "rounded-bl-sm bg-panel"
// //                   } ${hasReaction ? "mb-3" : ""}`}
// //                 >
// //                   {/* Quoted message */}
// //                   {m.replyTo && (
// //                     <button
// //                       onClick={() => jumpTo(m.replyTo!.id)}
// //                       className="mb-2 block w-full rounded-lg border-l-2 border-white/60 bg-black/20 px-2 py-1 text-left text-xs"
// //                     >
// //                       <span className="block font-semibold opacity-80">{m.replyTo.mine ? "You" : "Stranger"}</span>
// //                       <span className="line-clamp-2 opacity-80 [overflow-wrap:anywhere]">{m.replyTo.preview}</span>
// //                     </button>
// //                   )}

// //                   {m.kind === "text" ? (
// //                     <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{m.text}</p>
// //                   ) : (
// //                     <AudioBubble url={m.url} duration={m.duration} />
// //                   )}

// //                   {/* Reactions badge */}
// //                   {hasReaction && (
// //                     <span
// //                       className={`absolute -bottom-3 flex gap-0.5 rounded-full border border-white/15 bg-black px-1.5 py-0.5 text-sm shadow ${
// //                         m.mine ? "right-2" : "left-2"
// //                       }`}
// //                     >
// //                       {theirReaction && <span>{theirReaction}</span>}
// //                       {mineReaction && mineReaction !== theirReaction && <span>{mineReaction}</span>}
// //                     </span>
// //                   )}
// //                 </div>

// //                 {/* Always-visible action icons */}
// //                 {showActions && (
// //                   <div className="flex shrink-0 items-center gap-0.5 self-center text-mist">
// //                     <button
// //                       onClick={() => startReply(m)}
// //                       aria-label="Reply"
// //                       title="Reply"
// //                       className="rounded-full p-1.5 transition hover:bg-white/10 hover:text-white active:scale-90"
// //                     >
// //                       <Reply size={16} />
// //                     </button>
// //                     <button
// //                       onClick={() => setPicker(picker === m.id ? null : m.id)}
// //                       aria-label="React"
// //                       title="React"
// //                       className="rounded-full p-1.5 transition hover:bg-white/10 hover:text-white active:scale-90"
// //                     >
// //                       <Smile size={16} />
// //                     </button>
// //                   </div>
// //                 )}
// //               </div>

// //               {/* Emoji picker */}
// //               {picker === m.id && (
// //                 <div className="mt-1 flex items-center gap-1 rounded-full border border-white/10 bg-panel px-2 py-1">
// //                   {REACTIONS.map((e) => (
// //                     <button
// //                       key={e}
// //                       onClick={() => {
// //                         react(m.id, e);
// //                         setPicker(null);
// //                       }}
// //                       className={`rounded-full px-1 text-lg transition active:scale-90 ${
// //                         mineReaction === e ? "bg-white/15" : ""
// //                       }`}
// //                     >
// //                       {e}
// //                     </button>
// //                   ))}
// //                 </div>
// //               )}

// //               <p className="mt-1 text-[11px] text-mist">
// //                 {new Date(m.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
// //                 {m.mine &&
// //                   m.delivery !== "failed" &&
// //                   `, ${m.seen ? "seen" : m.delivery === "delivered" ? "delivered" : "sending"}`}
// //               </p>
// //               {m.delivery === "failed" && (
// //                 <button
// //                   onClick={() => retry(m)}
// //                   disabled={status !== "connected"}
// //                   className="text-xs text-amber-300 underline"
// //                 >
// //                   {m.error} Retry
// //                 </button>
// //               )}
// //             </div>
// //           );
// //         })}

// //         {status === "left" && (
// //           <p className="self-center rounded-full bg-panel px-4 py-2 text-sm">
// //             Stranger disconnected. Press Next to meet someone new.
// //           </p>
// //         )}

// //         {talking && status === "error" && <p className="self-center text-sm text-red-300">{notice}</p>}

// //         {status === "connected" && typing && (
// //           <p className="animate-pulse self-start text-sm text-mist">Stranger is typing…</p>
// //         )}

// //         <div ref={end} />
// //       </section>

// //       {status === "connected" && (
// //         <>
// //           {/* "Replying to" bar, sits right above the composer */}
// //           {replyTo && (
// //             <div className="mx-3 mb-1 flex items-center gap-2 rounded-xl border-l-2 border-violet bg-panel px-3 py-2 text-xs">
// //               <Reply size={14} className="shrink-0 text-mist" />
// //               <div className="min-w-0 flex-1">
// //                 <p className="font-semibold">Replying to {replyTo.mine ? "yourself" : "Stranger"}</p>
// //                 <p className="truncate text-mist">{replyTo.preview}</p>
// //               </div>
// //               <button
// //                 onClick={() => setReplyTo(null)}
// //                 aria-label="Cancel reply"
// //                 className="p-1 text-mist hover:text-white"
// //               >
// //                 <X size={16} />
// //               </button>
// //             </div>
// //           )}

// //           <Composer
// //             onText={(t: string) => {
// //               sendText(t, replyTo ?? undefined);
// //               setReplyTo(null);
// //             }}
// //             onVoice={(blob: Blob, duration: number) => {
// //               sendVoice(blob, duration, replyTo ?? undefined);
// //               setReplyTo(null);
// //             }}
// //             onTyping={sendTyping}
// //           />
// //         </>
// //       )}
// //     </main>
// //   );
// // }





// // "use client";
// // import { useEffect, useRef, useState } from "react";
// // import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
// // import { LogOut, Reply, SkipForward, Smile, X } from "lucide-react";
// // import type { useChat } from "@/lib/useChat";
// // import type { Message, ReplyRef } from "@/lib/types";
// // import AudioBubble from "./AudioBubble";
// // import Composer from "./Composer";
// // import Orbs from "./Orbs";
// // import ThemePicker from "./ThemePicker";

// // const LABEL = {
// //   idle: ["", ""],
// //   searching: ["Finding stranger", "bg-blue"],
// //   connected: ["Connected", "bg-emerald-400"],
// //   left: ["Stranger disconnected", "bg-mist"],
// //   reconnecting: ["Reconnecting", "bg-amber-400"],
// //   error: ["Connection error", "bg-red-500"],
// // };

// // // Tap one to send it straight away
// // const QUICK_REPLIES = ["Hi 👋", "Hello!", "What's up?", "Kemon acho?", "Tumi ki korcho?", "Where are you from?"];

// // // Must match the list on the server (server/chat.ts)
// // const REACTIONS = ["❤️", "😂", "👍", "😮", "😢", "🔥"];

// // const previewOf = (m: Message) => (m.kind === "text" ? m.text.slice(0, 80) : "🎤 Voice message");

// // const THRESHOLD = 56; // px to drag before reply triggers
// // const MAX = 80; // max drag distance

// // /**
// //  * Swipe a message to reply (touch / pen only).
// //  * dir = 1  → swipe right (stranger's messages)
// //  * dir = -1 → swipe left  (your messages)
// //  */
// // function SwipeRow({
// //   dir,
// //   enabled,
// //   onReply,
// //   children,
// // }: {
// //   dir: 1 | -1;
// //   enabled: boolean;
// //   onReply: () => void;
// //   children: ReactNode;
// // }) {
// //   const [d, setD] = useState(0);
// //   const start = useRef<{ x: number; y: number } | null>(null);
// //   const dragging = useRef(false);
// //   const buzzed = useRef(false);

// //   const reset = () => {
// //     start.current = null;
// //     dragging.current = false;
// //     buzzed.current = false;
// //     setD(0);
// //   };

// //   const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
// //     if (!enabled || e.pointerType === "mouse") return;
// //     start.current = { x: e.clientX, y: e.clientY };
// //     dragging.current = false;
// //     buzzed.current = false;
// //   };

// //   const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
// //     const s = start.current;
// //     if (!s) return;
// //     const mx = (e.clientX - s.x) * dir; // positive = toward the reply direction
// //     const my = e.clientY - s.y;

// //     if (!dragging.current) {
// //       // vertical scroll wins
// //       if (Math.abs(my) > 10 && Math.abs(my) > Math.abs(mx)) {
// //         start.current = null;
// //         return;
// //       }
// //       if (mx > 10 && mx > Math.abs(my)) {
// //         dragging.current = true;
// //         e.currentTarget.setPointerCapture(e.pointerId);
// //       } else return;
// //     }

// //     const next = Math.min(Math.max(mx, 0), MAX);
// //     setD(next);
// //     if (next >= THRESHOLD && !buzzed.current) {
// //       buzzed.current = true;
// //       navigator.vibrate?.(10);
// //     }
// //     if (next < THRESHOLD) buzzed.current = false;
// //   };

// //   const onUp = () => {
// //     if (dragging.current && d >= THRESHOLD) onReply();
// //     reset();
// //   };

// //   return (
// //     <div
// //       className="relative touch-pan-y"
// //       onPointerDown={onDown}
// //       onPointerMove={onMove}
// //       onPointerUp={onUp}
// //       onPointerCancel={reset}
// //     >
// //       <span
// //         aria-hidden
// //         className={`absolute top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white ${
// //           dir === 1 ? "left-0" : "right-0"
// //         }`}
// //         style={{ opacity: Math.min(d / THRESHOLD, 1) }}
// //       >
// //         <Reply size={16} />
// //       </span>
// //       <div style={{ transform: `translateX(${dir * d}px)` }}>{children}</div>
// //     </div>
// //   );
// // }

// // export default function Chat({
// //   status,
// //   messages,
// //   notice,
// //   typing,
// //   online,
// //   sendTyping,
// //   start,
// //   exit,
// //   sendText,
// //   sendVoice,
// //   react,
// //   retry,
// // }: ReturnType<typeof useChat>) {
// //   const end = useRef<HTMLDivElement>(null);
// //   const [picker, setPicker] = useState<string | null>(null); // message whose emoji picker is open
// //   const [replyTo, setReplyTo] = useState<ReplyRef | null>(null);

// //   useEffect(() => {
// //     end.current?.scrollIntoView({ block: "end" });
// //   }, [messages, status, typing, replyTo]);

// //   // Drop reply / open picker when the conversation changes
// //   useEffect(() => {
// //     if (status !== "connected") {
// //       setReplyTo(null);
// //       setPicker(null);
// //     }
// //   }, [status]);

// //   const [label, dot] = LABEL[status];
// //   const talking = status === "connected" || status === "left" || messages.length > 0;
// //   const iSentSomething = messages.some((m) => m.mine);
// //   const canAct = status === "connected";

// //   const startReply = (m: Message) => {
// //     setReplyTo({ id: m.id, preview: previewOf(m), mine: m.mine });
// //     setPicker(null);
// //   };

// //   const jumpTo = (id: string) => {
// //     const el = document.getElementById(`msg-${id}`);
// //     el?.scrollIntoView({ behavior: "smooth", block: "center" });
// //     el?.classList.add("ring-2", "ring-white/50");
// //     setTimeout(() => el?.classList.remove("ring-2", "ring-white/50"), 1200);
// //   };

// //   return (
// //     <div className="relative h-dvh overflow-hidden">
// //       {/* Background glow (static) */}
// //       <div aria-hidden className="pointer-events-none absolute inset-0">
// //         <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-violet opacity-20 blur-3xl" />
// //         <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue opacity-15 blur-3xl" />
// //       </div>

// //       <main className="relative mx-auto flex h-full max-w-2xl flex-col pt-[env(safe-area-inset-top)]">
// //         {/* Header (relative z-20 keeps the theme dropdown above the messages) */}
// //         <header className="relative z-20 flex items-center justify-between gap-2 border-b border-white/10 bg-white/5 px-3 py-2.5 backdrop-blur">
// //           <div className="flex min-w-0 items-center gap-2.5">
// //             <Orbs size="h-8 w-8" />
// //             <div className="min-w-0">
// //               <h1 className="font-bold leading-tight tracking-tight">AddaX</h1>
// //               <p role="status" className="flex items-center gap-1.5 text-xs text-mist">
// //                 <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
// //                 <span className="truncate">{label}</span>
// //                 {online > 0 && <span className="shrink-0 text-emerald-400">· {online} online</span>}
// //               </p>
// //             </div>
// //           </div>
// //           <div className="flex shrink-0 items-center gap-2">
// //             <ThemePicker />
// //             {/* Disabled while searching, so repeated clicks do nothing */}
// //             <button
// //               onClick={start}
// //               disabled={status === "searching" || status === "reconnecting"}
// //               className="btn primary !py-2"
// //             >
// //               <SkipForward size={16} />
// //               Next
// //             </button>
// //             <button onClick={exit} className="btn quiet !py-2">
// //               <LogOut size={16} />
// //               Exit
// //             </button>
// //           </div>
// //         </header>

// //         {/* Messages */}
// //         <section aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto overflow-x-hidden p-4">
// //           {/* Searching / reconnecting / error */}
// //           {!talking && (
// //             <div className="m-auto flex flex-col items-center gap-6 text-center">
// //               <Orbs searching={status === "searching" || status === "reconnecting"} />
// //               <div className="flex flex-col gap-1">
// //                 <p className="text-lg font-semibold">
// //                   {status === "error"
// //                     ? notice
// //                     : status === "reconnecting"
// //                     ? "Reconnecting…"
// //                     : "Finding someone for you..."}
// //                 </p>
// //                 {status === "searching" && online > 0 && (
// //                   <p className="text-sm text-mist">{online} people online now</p>
// //                 )}
// //               </div>
// //               <button onClick={status === "error" ? start : exit} className="btn quiet">
// //                 {status === "error" ? "Try again" : "Cancel"}
// //               </button>
// //             </div>
// //           )}

// //           {/* Just connected: quick messages */}
// //           {status === "connected" && !messages.length && (
// //             <div className="m-auto flex w-full max-w-sm flex-col items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
// //               <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
// //                 You’re connected
// //               </span>
// //               <p className="text-lg font-semibold">Say hello 👋</p>
// //               <div className="flex flex-wrap justify-center gap-2">
// //                 {QUICK_REPLIES.map((q) => (
// //                   <button
// //                     key={q}
// //                     onClick={() => sendText(q)}
// //                     className="rounded-full border border-white/15 bg-panel px-4 py-2 text-sm"
// //                   >
// //                     {q}
// //                   </button>
// //                 ))}
// //               </div>
// //               <p className="text-xs text-mist">Tip: swipe a message to reply, tap 😊 to react</p>
// //             </div>
// //           )}

// //           {/* Stranger spoke first: keep chips until you reply */}
// //           {status === "connected" && messages.length > 0 && !iSentSomething && (
// //             <div className="flex flex-wrap justify-center gap-2">
// //               {QUICK_REPLIES.slice(0, 4).map((q) => (
// //                 <button
// //                   key={q}
// //                   onClick={() => sendText(q)}
// //                   className="rounded-full border border-white/15 bg-panel px-3 py-1.5 text-xs"
// //                 >
// //                   {q}
// //                 </button>
// //               ))}
// //             </div>
// //           )}

// //           {messages.map((m) => {
// //             const mineReaction = m.reactions?.mine;
// //             const theirReaction = m.reactions?.theirs;
// //             const hasReaction = Boolean(mineReaction || theirReaction);
// //             const showActions = canAct && m.delivery !== "failed";

// //             return (
// //               <div
// //                 key={m.id}
// //                 className={`flex max-w-[90%] flex-col ${m.mine ? "items-end self-end" : "items-start self-start"}`}
// //               >
// //                 <SwipeRow dir={m.mine ? -1 : 1} enabled={showActions} onReply={() => startReply(m)}>
// //                   {/* Bubble + action icons side by side */}
// //                   <div className={`flex items-center gap-1.5 ${m.mine ? "flex-row-reverse" : ""}`}>
// //                     <div
// //                       id={`msg-${m.id}`}
// //                       className={`relative min-w-0 rounded-2xl px-4 py-2.5 shadow-sm ${
// //                         m.mine
// //                           ? "rounded-br-md bg-gradient-to-br from-violet to-blue text-white"
// //                           : "rounded-bl-md border border-white/10 bg-panel"
// //                       } ${hasReaction ? "mb-3" : ""}`}
// //                     >
// //                       {/* Quoted message */}
// //                       {m.replyTo && (
// //                         <button
// //                           onClick={() => jumpTo(m.replyTo!.id)}
// //                           className="mb-2 block w-full rounded-lg border-l-2 border-white/70 bg-black/25 px-2.5 py-1.5 text-left text-xs"
// //                         >
// //                           <span className="block font-semibold opacity-90">
// //                             {m.replyTo.mine ? "You" : "Stranger"}
// //                           </span>
// //                           <span className="line-clamp-2 opacity-80 [overflow-wrap:anywhere]">
// //                             {m.replyTo.preview}
// //                           </span>
// //                         </button>
// //                       )}

// //                       {m.kind === "text" ? (
// //                         <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{m.text}</p>
// //                       ) : (
// //                         <AudioBubble url={m.url} duration={m.duration} />
// //                       )}

// //                       {/* Reactions badge */}
// //                       {hasReaction && (
// //                         <span
// //                           className={`absolute -bottom-3 flex gap-0.5 rounded-full border border-white/15 bg-black px-1.5 py-0.5 text-sm shadow ${
// //                             m.mine ? "right-2" : "left-2"
// //                           }`}
// //                         >
// //                           {theirReaction && <span>{theirReaction}</span>}
// //                           {mineReaction && mineReaction !== theirReaction && <span>{mineReaction}</span>}
// //                         </span>
// //                       )}
// //                     </div>

// //                     {/* Action icons */}
// //                     {showActions && (
// //                       <div className="flex shrink-0 items-center gap-0.5 self-center text-mist">
// //                         <button
// //                           onClick={() => startReply(m)}
// //                           aria-label="Reply"
// //                           title="Reply"
// //                           className="rounded-full p-1.5 hover:bg-white/10 hover:text-white"
// //                         >
// //                           <Reply size={16} />
// //                         </button>
// //                         <button
// //                           onClick={() => setPicker(picker === m.id ? null : m.id)}
// //                           aria-label="React"
// //                           title="React"
// //                           className="rounded-full p-1.5 hover:bg-white/10 hover:text-white"
// //                         >
// //                           <Smile size={16} />
// //                         </button>
// //                       </div>
// //                     )}
// //                   </div>
// //                 </SwipeRow>

// //                 {/* Emoji picker */}
// //                 {picker === m.id && (
// //                   <div className="mt-1.5 flex items-center gap-1 rounded-full border border-white/10 bg-panel px-2 py-1 shadow-lg">
// //                     {REACTIONS.map((e) => (
// //                       <button
// //                         key={e}
// //                         onClick={() => {
// //                           react(m.id, e);
// //                           setPicker(null);
// //                         }}
// //                         className={`rounded-full px-1 text-lg ${mineReaction === e ? "bg-white/15" : ""}`}
// //                       >
// //                         {e}
// //                       </button>
// //                     ))}
// //                   </div>
// //                 )}

// //                 <p className="mt-1 text-[11px] text-mist">
// //                   {new Date(m.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
// //                   {m.mine &&
// //                     m.delivery !== "failed" &&
// //                     `, ${m.seen ? "seen" : m.delivery === "delivered" ? "delivered" : "sending"}`}
// //                 </p>
// //                 {m.delivery === "failed" && (
// //                   <button
// //                     onClick={() => retry(m)}
// //                     disabled={status !== "connected"}
// //                     className="text-xs text-amber-300 underline"
// //                   >
// //                     {m.error} Retry
// //                   </button>
// //                 )}
// //               </div>
// //             );
// //           })}

// //           {status === "left" && (
// //             <p className="self-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-center text-sm backdrop-blur">
// //               Stranger disconnected. Press <span className="font-semibold">Next</span> to meet someone new.
// //             </p>
// //           )}

// //           {talking && status === "error" && <p className="self-center text-sm text-red-300">{notice}</p>}

// //           {status === "connected" && typing && (
// //             <p className="self-start rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-mist">
// //               Stranger is typing…
// //             </p>
// //           )}

// //           <div ref={end} />
// //         </section>

// //         {/* Composer */}
// //         {status === "connected" && (
// //           <div className="border-t border-white/10 bg-white/5 backdrop-blur">
// //             {/* "Replying to" bar, sits right above the composer */}
// //             {replyTo && (
// //               <div className="mx-3 mt-2 flex items-center gap-2 rounded-xl border-l-2 border-violet bg-panel px-3 py-2 text-xs">
// //                 <Reply size={14} className="shrink-0 text-mist" />
// //                 <div className="min-w-0 flex-1">
// //                   <p className="font-semibold">Replying to {replyTo.mine ? "yourself" : "Stranger"}</p>
// //                   <p className="truncate text-mist">{replyTo.preview}</p>
// //                 </div>
// //                 <button
// //                   onClick={() => setReplyTo(null)}
// //                   aria-label="Cancel reply"
// //                   className="p-1 text-mist hover:text-white"
// //                 >
// //                   <X size={16} />
// //                 </button>
// //               </div>
// //             )}

// //             <Composer
// //               onText={(t: string) => {
// //                 sendText(t, replyTo ?? undefined);
// //                 setReplyTo(null);
// //               }}
// //               onVoice={(blob: Blob, duration: number) => {
// //                 sendVoice(blob, duration, replyTo ?? undefined);
// //                 setReplyTo(null);
// //               }}
// //               onTyping={sendTyping}
// //             />
// //           </div>
// //         )}
// //       </main>
// //     </div>
// //   );
// // }
















// "use client";
// import { useEffect, useRef, useState } from "react";
// import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, ReactNode } from "react";
// import { LogOut, Reply, SkipForward, Smile, X } from "lucide-react";
// import type { useChat } from "@/lib/useChat";
// import type { Message, ReplyRef } from "@/lib/types";
// import AudioBubble from "./AudioBubble";
// import Composer from "./Composer";
// import Orbs from "./Orbs";
// import ThemePicker from "./ThemePicker";

// const LABEL = {
//   idle: ["", ""],
//   searching: ["Finding stranger", "bg-blue"],
//   connected: ["Connected", "bg-emerald-400"],
//   left: ["Stranger disconnected", "bg-mist"],
//   reconnecting: ["Reconnecting", "bg-amber-400"],
//   error: ["Connection error", "bg-red-500"],
// };

// // Tap one to send it straight away
// const QUICK_REPLIES = ["Hi 👋", "Hello!", "What's up?", "Kemon acho?", "Tumi ki korcho?", "Where are you from?"];

// // Must match the list on the server (server/chat.ts)
// const REACTIONS = ["❤️", "😂", "👍", "😮", "😢", "🔥"];

// const previewOf = (m: Message) => (m.kind === "text" ? m.text.slice(0, 80) : "🎤 Voice message");

// const THRESHOLD = 56; // px to drag before reply triggers
// const MAX = 80; // max drag distance

// /**
//  * Swipe a message to reply (touch / pen only).
//  * dir = 1  → swipe right (stranger's messages)
//  * dir = -1 → swipe left  (your messages)
//  */
// function SwipeRow({
//   dir,
//   enabled,
//   onReply,
//   children,
// }: {
//   dir: 1 | -1;
//   enabled: boolean;
//   onReply: () => void;
//   children: ReactNode;
// }) {
//   const [d, setD] = useState(0);
//   const start = useRef<{ x: number; y: number } | null>(null);
//   const dragging = useRef(false);
//   const buzzed = useRef(false);

//   const reset = () => {
//     start.current = null;
//     dragging.current = false;
//     buzzed.current = false;
//     setD(0);
//   };

//   const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
//     if (!enabled || e.pointerType === "mouse") return;
//     start.current = { x: e.clientX, y: e.clientY };
//     dragging.current = false;
//     buzzed.current = false;
//   };

//   const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
//     const s = start.current;
//     if (!s) return;
//     const mx = (e.clientX - s.x) * dir; // positive = toward the reply direction
//     const my = e.clientY - s.y;

//     if (!dragging.current) {
//       // vertical scroll wins
//       if (Math.abs(my) > 10 && Math.abs(my) > Math.abs(mx)) {
//         start.current = null;
//         return;
//       }
//       if (mx > 10 && mx > Math.abs(my)) {
//         dragging.current = true;
//         e.currentTarget.setPointerCapture(e.pointerId);
//       } else return;
//     }

//     const next = Math.min(Math.max(mx, 0), MAX);
//     setD(next);
//     if (next >= THRESHOLD && !buzzed.current) {
//       buzzed.current = true;
//       navigator.vibrate?.(10);
//     }
//     if (next < THRESHOLD) buzzed.current = false;
//   };

//   const onUp = () => {
//     if (dragging.current && d >= THRESHOLD) onReply();
//     reset();
//   };

//   return (
//     <div
//       className="relative touch-pan-y"
//       onPointerDown={onDown}
//       onPointerMove={onMove}
//       onPointerUp={onUp}
//       onPointerCancel={reset}
//     >
//       <span
//         aria-hidden
//         className={`absolute top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white ${
//           dir === 1 ? "left-0" : "right-0"
//         }`}
//         style={{ opacity: Math.min(d / THRESHOLD, 1) }}
//       >
//         <Reply size={16} />
//       </span>
//       <div style={{ transform: `translateX(${dir * d}px)` }}>{children}</div>
//     </div>
//   );
// }

// export default function Chat({
//   status,
//   messages,
//   notice,
//   typing,
//   online,
//   sendTyping,
//   start,
//   exit,
//   sendText,
//   sendVoice,
//   react,
//   retry,
// }: ReturnType<typeof useChat>) {
//   const end = useRef<HTMLDivElement>(null);
//   const composerBox = useRef<HTMLDivElement>(null);
//   const [picker, setPicker] = useState<string | null>(null); // message whose emoji picker is open
//   const [replyTo, setReplyTo] = useState<ReplyRef | null>(null);

//   useEffect(() => {
//     end.current?.scrollIntoView({ block: "end" });
//   }, [messages, status, typing, replyTo]);

//   // Drop reply / open picker when the conversation changes
//   useEffect(() => {
//     if (status !== "connected") {
//       setReplyTo(null);
//       setPicker(null);
//     }
//   }, [status]);

//   const [label, dot] = LABEL[status];
//   const talking = status === "connected" || status === "left" || messages.length > 0;
//   const iSentSomething = messages.some((m) => m.mine);
//   const canAct = status === "connected";

//   const startReply = (m: Message) => {
//     setReplyTo({ id: m.id, preview: previewOf(m), mine: m.mine });
//     setPicker(null);
//   };

//   const jumpTo = (id: string) => {
//     const el = document.getElementById(`msg-${id}`);
//     el?.scrollIntoView({ behavior: "smooth", block: "center" });
//     el?.classList.add("ring-2", "ring-white/50");
//     setTimeout(() => el?.classList.remove("ring-2", "ring-white/50"), 1200);
//   };

//   // Tapping a button in the composer must not take focus away from the text box,
//   // otherwise the phone keyboard closes.
//   const keepKeyboard = (e: ReactMouseEvent<HTMLDivElement>) => {
//     const a = document.activeElement;
//     const typingNow = a instanceof HTMLElement && a.matches("textarea, input");
//     if (typingNow && (e.target as HTMLElement).closest("button")) e.preventDefault();
//   };

//   // After sending text, put the cursor back so the keyboard stays open
//   const refocus = () =>
//     composerBox.current
//       ?.querySelector<HTMLElement>("textarea, input:not([type=file]):not([type=button])")
//       ?.focus({ preventScroll: true });

//   return (
//     <div className="relative h-dvh overflow-hidden">
//       {/* Background glow (static) */}
//       <div aria-hidden className="pointer-events-none absolute inset-0">
//         <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-violet opacity-20 blur-3xl" />
//         <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue opacity-15 blur-3xl" />
//       </div>

//       <main className="relative mx-auto flex h-full max-w-2xl flex-col pt-[env(safe-area-inset-top)]">
//         {/* Header (relative z-20 keeps the theme dropdown above the messages) */}
//         <header className="relative z-20 flex items-center justify-between gap-2 border-b border-white/10 bg-white/5 px-3 py-2.5 backdrop-blur">
//           <div className="flex min-w-0 items-center gap-2.5">
//             <Orbs size="h-8 w-8" />
//             <h1 className="font-bold tracking-tight">AddaX</h1>
//           </div>
//           <div className="flex shrink-0 items-center gap-2">
//             <ThemePicker />
//             {/* Disabled while searching, so repeated clicks do nothing */}
//             <button
//               onClick={start}
//               disabled={status === "searching" || status === "reconnecting"}
//               aria-label="Next"
//               className="btn primary !px-3 !py-2 sm:!px-4"
//             >
//               <SkipForward size={16} />
//               <span className="hidden sm:inline">Next</span>
//             </button>
//             <button onClick={exit} aria-label="Exit" className="btn quiet !px-3 !py-2 sm:!px-4">
//               <LogOut size={16} />
//               <span className="hidden sm:inline">Exit</span>
//             </button>
//           </div>
//         </header>

//         {/* Status bar: always fully visible, also on small phones */}
//         <div
//           role="status"
//           className="relative z-10 flex items-center justify-center gap-2 border-b border-white/5 bg-white/5 px-3 py-1.5 text-xs text-mist"
//         >
//           <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
//           <span>{label}</span>
//           {online > 0 && (
//             <>
//               <span>·</span>
//               <span className="text-emerald-400">{online} online</span>
//             </>
//           )}
//         </div>

//         {/* Messages */}
//         <section aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto overflow-x-hidden p-4">
//           {/* Searching / reconnecting / error */}
//           {!talking && (
//             <div className="m-auto flex flex-col items-center gap-6 text-center">
//               <Orbs searching={status === "searching" || status === "reconnecting"} />
//               <p className="text-lg font-semibold">
//                 {status === "error"
//                   ? notice
//                   : status === "reconnecting"
//                   ? "Reconnecting…"
//                   : "Finding someone for you..."}
//               </p>
//               <button onClick={status === "error" ? start : exit} className="btn quiet">
//                 {status === "error" ? "Try again" : "Cancel"}
//               </button>
//             </div>
//           )}

//           {/* Just connected: quick messages */}
//           {status === "connected" && !messages.length && (
//             <div className="m-auto flex w-full max-w-sm flex-col items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
//               <p className="text-lg font-semibold">Say hello 👋</p>
//               <div className="flex flex-wrap justify-center gap-2">
//                 {QUICK_REPLIES.map((q) => (
//                   <button
//                     key={q}
//                     onClick={() => sendText(q)}
//                     className="rounded-full border border-white/15 bg-panel px-4 py-2 text-sm"
//                   >
//                     {q}
//                   </button>
//                 ))}
//               </div>
//               <p className="text-xs text-mist">Swipe a message to reply, tap 😊 to react</p>
//             </div>
//           )}

//           {/* Stranger spoke first: keep chips until you reply */}
//           {status === "connected" && messages.length > 0 && !iSentSomething && (
//             <div className="flex flex-wrap justify-center gap-2">
//               {QUICK_REPLIES.slice(0, 4).map((q) => (
//                 <button
//                   key={q}
//                   onClick={() => sendText(q)}
//                   className="rounded-full border border-white/15 bg-panel px-3 py-1.5 text-xs"
//                 >
//                   {q}
//                 </button>
//               ))}
//             </div>
//           )}

//           {messages.map((m) => {
//             const mineReaction = m.reactions?.mine;
//             const theirReaction = m.reactions?.theirs;
//             const hasReaction = Boolean(mineReaction || theirReaction);
//             const showActions = canAct && m.delivery !== "failed";

//             return (
//               <div
//                 key={m.id}
//                 className={`flex max-w-[90%] flex-col ${m.mine ? "items-end self-end" : "items-start self-start"}`}
//               >
//                 <SwipeRow dir={m.mine ? -1 : 1} enabled={showActions} onReply={() => startReply(m)}>
//                   {/* Bubble + action icons side by side */}
//                   <div className={`flex items-center gap-1.5 ${m.mine ? "flex-row-reverse" : ""}`}>
//                     <div
//                       id={`msg-${m.id}`}
//                       className={`relative min-w-0 rounded-2xl px-4 py-2.5 shadow-sm ${
//                         m.mine
//                           ? "rounded-br-md bg-gradient-to-br from-violet to-blue text-white"
//                           : "rounded-bl-md border border-white/10 bg-panel"
//                       } ${hasReaction ? "mb-3" : ""}`}
//                     >
//                       {/* Quoted message */}
//                       {m.replyTo && (
//                         <button
//                           onClick={() => jumpTo(m.replyTo!.id)}
//                           className="mb-2 block w-full rounded-lg border-l-2 border-white/70 bg-black/25 px-2.5 py-1.5 text-left text-xs"
//                         >
//                           <span className="block font-semibold opacity-90">
//                             {m.replyTo.mine ? "You" : "Stranger"}
//                           </span>
//                           <span className="line-clamp-2 opacity-80 [overflow-wrap:anywhere]">
//                             {m.replyTo.preview}
//                           </span>
//                         </button>
//                       )}

//                       {m.kind === "text" ? (
//                         <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{m.text}</p>
//                       ) : (
//                         <AudioBubble url={m.url} duration={m.duration} />
//                       )}

//                       {/* Reactions badge */}
//                       {hasReaction && (
//                         <span
//                           className={`absolute -bottom-3 flex gap-0.5 rounded-full border border-white/15 bg-black px-1.5 py-0.5 text-sm shadow ${
//                             m.mine ? "right-2" : "left-2"
//                           }`}
//                         >
//                           {theirReaction && <span>{theirReaction}</span>}
//                           {mineReaction && mineReaction !== theirReaction && <span>{mineReaction}</span>}
//                         </span>
//                       )}
//                     </div>

//                     {/* Action icons */}
//                     {showActions && (
//                       <div className="flex shrink-0 items-center gap-0.5 self-center text-mist">
//                         <button
//                           onClick={() => startReply(m)}
//                           aria-label="Reply"
//                           title="Reply"
//                           className="rounded-full p-1.5 hover:bg-white/10 hover:text-white"
//                         >
//                           <Reply size={16} />
//                         </button>
//                         <button
//                           onClick={() => setPicker(picker === m.id ? null : m.id)}
//                           aria-label="React"
//                           title="React"
//                           className="rounded-full p-1.5 hover:bg-white/10 hover:text-white"
//                         >
//                           <Smile size={16} />
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 </SwipeRow>

//                 {/* Emoji picker */}
//                 {picker === m.id && (
//                   <div className="mt-1.5 flex items-center gap-1 rounded-full border border-white/10 bg-panel px-2 py-1 shadow-lg">
//                     {REACTIONS.map((e) => (
//                       <button
//                         key={e}
//                         onClick={() => {
//                           react(m.id, e);
//                           setPicker(null);
//                         }}
//                         className={`rounded-full px-1 text-lg ${mineReaction === e ? "bg-white/15" : ""}`}
//                       >
//                         {e}
//                       </button>
//                     ))}
//                   </div>
//                 )}

//                 <p className="mt-1 text-[11px] text-mist">
//                   {new Date(m.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
//                   {m.mine &&
//                     m.delivery !== "failed" &&
//                     `, ${m.seen ? "seen" : m.delivery === "delivered" ? "delivered" : "sending"}`}
//                 </p>
//                 {m.delivery === "failed" && (
//                   <button
//                     onClick={() => retry(m)}
//                     disabled={status !== "connected"}
//                     className="text-xs text-amber-300 underline"
//                   >
//                     {m.error} Retry
//                   </button>
//                 )}
//               </div>
//             );
//           })}

//           {status === "left" && (
//             <p className="self-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-center text-sm backdrop-blur">
//               Stranger disconnected. Press <span className="font-semibold">Next</span> to meet someone new.
//             </p>
//           )}

//           {talking && status === "error" && <p className="self-center text-sm text-red-300">{notice}</p>}

//           {status === "connected" && typing && (
//             <p className="self-start rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-mist">
//               Stranger is typing…
//             </p>
//           )}

//           <div ref={end} />
//         </section>

//         {/* Composer */}
//         {status === "connected" && (
//           <div className="border-t border-white/10 bg-white/5 backdrop-blur">
//             {/* "Replying to" bar, sits right above the composer */}
//             {replyTo && (
//               <div className="mx-3 mt-2 flex items-center gap-2 rounded-xl border-l-2 border-violet bg-panel px-3 py-2 text-xs">
//                 <Reply size={14} className="shrink-0 text-mist" />
//                 <div className="min-w-0 flex-1">
//                   <p className="font-semibold">Replying to {replyTo.mine ? "yourself" : "Stranger"}</p>
//                   <p className="truncate text-mist">{replyTo.preview}</p>
//                 </div>
//                 <button
//                   onClick={() => setReplyTo(null)}
//                   aria-label="Cancel reply"
//                   className="p-1 text-mist hover:text-white"
//                 >
//                   <X size={16} />
//                 </button>
//               </div>
//             )}

//             <div ref={composerBox} onMouseDown={keepKeyboard}>
//               <Composer
//                 onText={(t: string) => {
//                   sendText(t, replyTo ?? undefined);
//                   setReplyTo(null);
//                   refocus();
//                 }}
//                 onVoice={(blob: Blob, duration: number) => {
//                   sendVoice(blob, duration, replyTo ?? undefined);
//                   setReplyTo(null);
//                 }}
//                 onTyping={sendTyping}
//               />
//             </div>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }



"use client";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { LogOut, Reply, SkipForward, X } from "lucide-react";
import type { useChat } from "@/lib/useChat";
import type { Message, ReplyRef } from "@/lib/types";
import AudioBubble from "./AudioBubble";
import Composer from "./Composer";
import Orbs from "./Orbs";
import ThemePicker from "./ThemePicker";

const LABEL = {
  idle: ["", ""],
  searching: ["Finding stranger", "bg-blue"],
  connected: ["Connected", "bg-emerald-400"],
  left: ["Stranger disconnected", "bg-mist"],
  reconnecting: ["Reconnecting", "bg-amber-400"],
  error: ["Connection error", "bg-red-500"],
};

// Tap one to send it straight away
const QUICK_REPLIES = ["Hi 👋", "Hello!", "What's up?", "Kemon acho?", "Tumi ki korcho?", "Where are you from?"];

// Must match the list on the server (server/chat.ts)
const REACTIONS = ["❤️", "😂", "👍", "😮", "😢", "🔥"];

const previewOf = (m: Message) => (m.kind === "text" ? m.text.slice(0, 80) : "🎤 Voice message");

const THRESHOLD = 56; // px to drag before reply triggers
const MAX = 80; // max drag distance
const HOLD_MS = 450; // press-and-hold time to open reactions
const HOLD_SLOP = 10; // px the finger may move while holding

/**
 * Swipe a message to reply (touch / pen only).
 * dir = 1  → swipe right (stranger's messages)
 * dir = -1 → swipe left  (your messages)
 */
function SwipeRow({
  dir,
  enabled,
  onReply,
  children,
}: {
  dir: 1 | -1;
  enabled: boolean;
  onReply: () => void;
  children: ReactNode;
}) {
  const [d, setD] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const dragging = useRef(false);
  const buzzed = useRef(false);

  const reset = () => {
    start.current = null;
    dragging.current = false;
    buzzed.current = false;
    setD(0);
  };

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType === "mouse") return;
    start.current = { x: e.clientX, y: e.clientY };
    dragging.current = false;
    buzzed.current = false;
  };

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = start.current;
    if (!s) return;
    const mx = (e.clientX - s.x) * dir; // positive = toward the reply direction
    const my = e.clientY - s.y;

    if (!dragging.current) {
      // vertical scroll wins
      if (Math.abs(my) > 10 && Math.abs(my) > Math.abs(mx)) {
        start.current = null;
        return;
      }
      if (mx > 10 && mx > Math.abs(my)) {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
      } else return;
    }

    const next = Math.min(Math.max(mx, 0), MAX);
    setD(next);
    if (next >= THRESHOLD && !buzzed.current) {
      buzzed.current = true;
      navigator.vibrate?.(10);
    }
    if (next < THRESHOLD) buzzed.current = false;
  };

  const onUp = () => {
    if (dragging.current && d >= THRESHOLD) onReply();
    reset();
  };

  return (
    <div
      className="relative touch-pan-y"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={reset}
    >
      <span
        aria-hidden
        className={`absolute top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white ${
          dir === 1 ? "left-0" : "right-0"
        }`}
        style={{ opacity: Math.min(d / THRESHOLD, 1) }}
      >
        <Reply size={16} />
      </span>
      <div style={{ transform: `translateX(${dir * d}px)` }}>{children}</div>
    </div>
  );
}

export default function Chat({
  status,
  messages,
  notice,
  typing,
  online,
  sendTyping,
  start,
  exit,
  sendText,
  sendVoice,
  react,
  retry,
}: ReturnType<typeof useChat>) {
  const end = useRef<HTMLDivElement>(null);
  const composerBox = useRef<HTMLDivElement>(null);
  const [picker, setPicker] = useState<string | null>(null); // message whose reactions are open
  const [replyTo, setReplyTo] = useState<ReplyRef | null>(null);

  // --- press-and-hold to open reactions ---
  const hold = useRef<{ timer: ReturnType<typeof setTimeout>; x: number; y: number } | null>(null);

  const cancelHold = () => {
    if (hold.current) clearTimeout(hold.current.timer);
    hold.current = null;
  };

  const holdStart = (e: ReactPointerEvent<HTMLElement>, id: string) => {
    cancelHold();
    hold.current = {
      x: e.clientX,
      y: e.clientY,
      timer: setTimeout(() => {
        hold.current = null;
        setPicker(id);
        navigator.vibrate?.(15);
      }, HOLD_MS),
    };
  };

  const holdMove = (e: ReactPointerEvent<HTMLElement>) => {
    const h = hold.current;
    if (h && Math.hypot(e.clientX - h.x, e.clientY - h.y) > HOLD_SLOP) cancelHold();
  };

  useEffect(() => cancelHold, []);

  // Click / tap anywhere outside the reaction options (or press Esc) closes them
  useEffect(() => {
    if (!picker) return;
    const away = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest("[data-reactions]")) setPicker(null);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setPicker(null);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [picker]);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [messages, status, typing, replyTo]);

  // Drop reply / open reactions when the conversation changes
  useEffect(() => {
    if (status !== "connected") {
      setReplyTo(null);
      setPicker(null);
    }
  }, [status]);

  const [label, dot] = LABEL[status];
  const talking = status === "connected" || status === "left" || messages.length > 0;
  const iSentSomething = messages.some((m) => m.mine);
  const canAct = status === "connected";

  const startReply = (m: Message) => {
    setReplyTo({ id: m.id, preview: previewOf(m), mine: m.mine });
    setPicker(null);
  };

  const jumpTo = (id: string) => {
    const el = document.getElementById(`msg-${id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    el?.classList.add("ring-2", "ring-white/50");
    setTimeout(() => el?.classList.remove("ring-2", "ring-white/50"), 1200);
  };

  // Tapping a button in the composer must not take focus away from the text box,
  // otherwise the phone keyboard closes.
  const keepKeyboard = (e: ReactMouseEvent<HTMLDivElement>) => {
    const a = document.activeElement;
    const typingNow = a instanceof HTMLElement && a.matches("textarea, input");
    if (typingNow && (e.target as HTMLElement).closest("button")) e.preventDefault();
  };

  // After sending text, put the cursor back so the keyboard stays open
  const refocus = () =>
    composerBox.current
      ?.querySelector<HTMLElement>("textarea, input:not([type=file]):not([type=button])")
      ?.focus({ preventScroll: true });

  return (
    <div className="relative h-dvh overflow-hidden">
      {/* Background glow (static) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-violet opacity-20 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue opacity-15 blur-3xl" />
      </div>

      <main className="relative mx-auto flex h-full max-w-2xl flex-col pt-[env(safe-area-inset-top)]">
        {/* Header (relative z-20 keeps the theme dropdown above the messages) */}
        <header className="relative z-20 flex items-center justify-between gap-2 border-b border-white/10 bg-white/5 px-3 py-2.5 backdrop-blur">
          <div className="flex min-w-0 items-center gap-2.5">
            <Orbs size="h-8 w-8" />
            <h1 className="font-bold tracking-tight">AddaX</h1>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <ThemePicker />
            {/* Disabled while searching, so repeated clicks do nothing */}
            <button
              onClick={start}
              disabled={status === "searching" || status === "reconnecting"}
              aria-label="Next"
              className="btn primary !px-3 !py-2 sm:!px-4"
            >
              <SkipForward size={16} />
              <span className="hidden sm:inline">Next</span>
            </button>
            <button onClick={exit} aria-label="Exit" className="btn quiet !px-3 !py-2 sm:!px-4">
              <LogOut size={16} />
              <span className="hidden sm:inline">Exit</span>
            </button>
          </div>
        </header>

        {/* Status bar: always fully visible, also on small phones */}
        <div
          role="status"
          className="relative z-10 flex items-center justify-center gap-2 border-b border-white/5 bg-white/5 px-3 py-1.5 text-xs text-mist"
        >
          <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
          <span>{label}</span>
          {online > 0 && (
            <>
              <span>·</span>
              <span className="text-emerald-400">{online} online</span>
            </>
          )}
        </div>

        {/* Messages */}
        <section aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto overflow-x-hidden p-4">
          {/* Searching / reconnecting / error */}
          {!talking && (
            <div className="m-auto flex flex-col items-center gap-6 text-center">
              <Orbs searching={status === "searching" || status === "reconnecting"} />
              <p className="text-lg font-semibold">
                {status === "error"
                  ? notice
                  : status === "reconnecting"
                  ? "Reconnecting…"
                  : "Finding someone for you..."}
              </p>
              <button onClick={status === "error" ? start : exit} className="btn quiet">
                {status === "error" ? "Try again" : "Cancel"}
              </button>
            </div>
          )}

          {/* Just connected: quick messages */}
          {status === "connected" && !messages.length && (
            <div className="m-auto flex w-full max-w-sm flex-col items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
              <p className="text-lg font-semibold">Say hello 👋</p>
              <div className="flex flex-wrap justify-center gap-2">
                {QUICK_REPLIES.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendText(q)}
                    className="rounded-full border border-white/15 bg-panel px-4 py-2 text-sm"
                  >
                    {q}
                  </button>
                ))}
              </div>
              <p className="text-xs text-mist">Swipe a message to reply, hold it to react</p>
            </div>
          )}

          {/* Stranger spoke first: keep chips until you reply */}
          {status === "connected" && messages.length > 0 && !iSentSomething && (
            <div className="flex flex-wrap justify-center gap-2">
              {QUICK_REPLIES.slice(0, 4).map((q) => (
                <button
                  key={q}
                  onClick={() => sendText(q)}
                  className="rounded-full border border-white/15 bg-panel px-3 py-1.5 text-xs"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {messages.map((m) => {
            const mineReaction = m.reactions?.mine;
            const theirReaction = m.reactions?.theirs;
            const hasReaction = Boolean(mineReaction || theirReaction);
            const showActions = canAct && m.delivery !== "failed";

            return (
              <div
                key={m.id}
                className={`flex max-w-[90%] flex-col ${m.mine ? "items-end self-end" : "items-start self-start"}`}
              >
                <SwipeRow dir={m.mine ? -1 : 1} enabled={showActions} onReply={() => startReply(m)}>
                  {/* Bubble + reply icon side by side */}
                  <div className={`flex items-center gap-1.5 ${m.mine ? "flex-row-reverse" : ""}`}>
                    <div
                      id={`msg-${m.id}`}
                      onPointerDown={showActions ? (e) => holdStart(e, m.id) : undefined}
                      onPointerMove={holdMove}
                      onPointerUp={cancelHold}
                      onPointerCancel={cancelHold}
                      onPointerLeave={cancelHold}
                      onContextMenu={(e) => {
                        if (!showActions) return;
                        e.preventDefault();
                        setPicker(m.id);
                      }}
                      className={`relative min-w-0 rounded-2xl px-4 py-2.5 shadow-sm [-webkit-touch-callout:none] [@media(pointer:coarse)]:select-none ${
                        m.mine
                          ? "rounded-br-md bg-gradient-to-br from-violet to-blue text-white"
                          : "rounded-bl-md border border-white/10 bg-panel"
                      } ${hasReaction ? "mb-3" : ""}`}
                    >
                      {/* Quoted message */}
                      {m.replyTo && (
                        <button
                          onClick={() => jumpTo(m.replyTo!.id)}
                          className="mb-2 block w-full rounded-lg border-l-2 border-white/70 bg-black/25 px-2.5 py-1.5 text-left text-xs"
                        >
                          <span className="block font-semibold opacity-90">
                            {m.replyTo.mine ? "You" : "Stranger"}
                          </span>
                          <span className="line-clamp-2 opacity-80 [overflow-wrap:anywhere]">
                            {m.replyTo.preview}
                          </span>
                        </button>
                      )}

                      {m.kind === "text" ? (
                        <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{m.text}</p>
                      ) : (
                        <AudioBubble url={m.url} duration={m.duration} />
                      )}

                      {/* Reactions badge */}
                      {hasReaction && (
                        <span
                          className={`absolute -bottom-3 flex gap-0.5 rounded-full border border-white/15 bg-black px-1.5 py-0.5 text-sm shadow ${
                            m.mine ? "right-2" : "left-2"
                          }`}
                        >
                          {theirReaction && <span>{theirReaction}</span>}
                          {mineReaction && mineReaction !== theirReaction && <span>{mineReaction}</span>}
                        </span>
                      )}
                    </div>

                    {/* Reply icon */}
                    {showActions && (
                      <div className="flex shrink-0 items-center gap-0.5 self-center text-mist">
                        <button
                          onClick={() => startReply(m)}
                          aria-label="Reply"
                          title="Reply"
                          className="rounded-full p-1.5 hover:bg-white/10 hover:text-white"
                        >
                          <Reply size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                </SwipeRow>

                {/* Reaction options (hold a message to open) */}
                {picker === m.id && (
                  <div
                    data-reactions
                    className="mt-1.5 flex items-center gap-1 rounded-full border border-white/10 bg-panel px-2 py-1 shadow-lg"
                  >
                    {REACTIONS.map((e) => (
                      <button
                        key={e}
                        onClick={() => {
                          react(m.id, e);
                          setPicker(null);
                        }}
                        className={`rounded-full px-1 text-lg ${mineReaction === e ? "bg-white/15" : ""}`}
                      >
                        {e}
                      </button>
                    ))}
                  </div>
                )}

                <p className="mt-1 text-[11px] text-mist">
                  {new Date(m.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  {m.mine &&
                    m.delivery !== "failed" &&
                    `, ${m.seen ? "seen" : m.delivery === "delivered" ? "delivered" : "sending"}`}
                </p>
                {m.delivery === "failed" && (
                  <button
                    onClick={() => retry(m)}
                    disabled={status !== "connected"}
                    className="text-xs text-amber-300 underline"
                  >
                    {m.error} Retry
                  </button>
                )}
              </div>
            );
          })}

          {status === "left" && (
            <p className="self-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-center text-sm backdrop-blur">
              Stranger disconnected. Press <span className="font-semibold">Next</span> to meet someone new.
            </p>
          )}

          {talking && status === "error" && <p className="self-center text-sm text-red-300">{notice}</p>}

          {status === "connected" && typing && (
            <p className="self-start rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-mist">
              Stranger is typing…
            </p>
          )}

          <div ref={end} />
        </section>

        {/* Composer */}
        {status === "connected" && (
          <div className="border-t border-white/10 bg-white/5 backdrop-blur">
            {/* "Replying to" bar, sits right above the composer */}
            {replyTo && (
              <div className="mx-3 mt-2 flex items-center gap-2 rounded-xl border-l-2 border-violet bg-panel px-3 py-2 text-xs">
                <Reply size={14} className="shrink-0 text-mist" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">Replying to {replyTo.mine ? "yourself" : "Stranger"}</p>
                  <p className="truncate text-mist">{replyTo.preview}</p>
                </div>
                <button
                  onClick={() => setReplyTo(null)}
                  aria-label="Cancel reply"
                  className="p-1 text-mist hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            <div ref={composerBox} onMouseDown={keepKeyboard}>
              <Composer
                onText={(t: string) => {
                  sendText(t, replyTo ?? undefined);
                  setReplyTo(null);
                  refocus();
                }}
                onVoice={(blob: Blob, duration: number) => {
                  sendVoice(blob, duration, replyTo ?? undefined);
                  setReplyTo(null);
                }}
                onTyping={sendTyping}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}