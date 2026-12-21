



// // "use client";
// // import { useEffect, useRef, useState } from "react";
// // import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, ReactNode } from "react";
// // import { LogOut, Mic, Reply, SkipForward, Volume2, VolumeX, X } from "lucide-react";
// // import type { useChat } from "@/lib/useChat";
// // import type { Message, ReplyRef } from "@/lib/types";
// // import { chatSound } from "@/lib/chatSound";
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
// // const QUICK_REPLIES = [
// //   "Hi 👋",
// //   "Hello!",
// //   "Tui ken aso?",
// //   "Mamu ki hobor?",
// //   "Tui honde?",
// //   "Tui hothtun aishshu?",
// //   "Ai gom asi",
// //   "Where are you from?",
// // ];
// // // Must match the list on the server (server/chat.ts)
// // const REACTIONS = ["❤️", "😂", "👍", "😮", "😢", "🔥"];

// // const previewOf = (m: Message) => (m.kind === "text" ? m.text.slice(0, 80) : "🎤 Voice message");

// // const THRESHOLD = 56; // px to drag before reply triggers
// // const MAX = 80; // max drag distance
// // const HOLD_MS = 450; // press-and-hold time to open reactions
// // const HOLD_SLOP = 10; // px the finger may move while holding
// // const MUTE_KEY = "addax_chat_muted";

// // /**
// // - Swipe a message to reply (touch / pen only).
// // - dir = 1  → swipe right (stranger's messages)
// // - dir = -1 → swipe left  (your messages)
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
// //         className={`absolute top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/15 text-current dark:bg-white/15 dark:text-white ${dir === 1 ? "left-0" : "right-0"
// //           }`}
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
// //   voice,
// //   sendTyping,
// //   askVoice,
// //   answerVoice,
// //   stopVoice,
// //   start,
// //   exit,
// //   sendText,
// //   sendVoice,
// //   react,
// //   retry,
// // }: ReturnType<typeof useChat>) {
// //   const end = useRef<HTMLDivElement>(null);
// //   const composerBox = useRef<HTMLDivElement>(null);
// //   const [picker, setPicker] = useState<string | null>(null); // message whose reactions are open
// //   const [replyTo, setReplyTo] = useState<ReplyRef | null>(null);
// //   const [muted, setMuted] = useState(false);

// //   // Load mute preference from localStorage on client
// //   useEffect(() => {
// //     try {
// //       setMuted(localStorage.getItem(MUTE_KEY) === "1");
// //     } catch {
// //       // ignore storage errors
// //     }
// //   }, []);

// //   const toggleMute = () => {
// //     setMuted((prev) => {
// //       const next = !prev;
// //       try {
// //         localStorage.setItem(MUTE_KEY, next ? "1" : "0");
// //       } catch {
// //         // ignore storage errors
// //       }
// //       return next;
// //     });
// //   };

// //   // --- incoming message sound tracking ---
// //   const seenMsgIds = useRef<Set<string>>(new Set());
// //   const initializedMsgs = useRef(false);

// //   useEffect(() => {
// //     if (!initializedMsgs.current) {
// //       messages.forEach((m) => seenMsgIds.current.add(m.id));
// //       initializedMsgs.current = true;
// //       return;
// //     }

// //     let hasNewIncoming = false;
// //     for (const m of messages) {
// //       if (!seenMsgIds.current.has(m.id)) {
// //         seenMsgIds.current.add(m.id);
// //         if (!m.mine && m.delivery !== "failed") {
// //           hasNewIncoming = true;
// //         }
// //       }
// //     }

// //     if (hasNewIncoming && status === "connected" && !muted) {
// //       chatSound.incoming();
// //     }
// //   }, [messages, status, muted]);

// //   // --- press-and-hold to open reactions ---
// //   const hold = useRef<{ timer: ReturnType<typeof setTimeout>; x: number; y: number } | null>(null);

// //   const cancelHold = () => {
// //     if (hold.current) clearTimeout(hold.current.timer);
// //     hold.current = null;
// //   };

// //   const holdStart = (e: ReactPointerEvent<HTMLElement>, id: string) => {
// //     cancelHold();
// //     hold.current = {
// //       x: e.clientX,
// //       y: e.clientY,
// //       timer: setTimeout(() => {
// //         hold.current = null;
// //         setPicker(id);
// //         navigator.vibrate?.(15);
// //       }, HOLD_MS),
// //     };
// //   };

// //   const holdMove = (e: ReactPointerEvent<HTMLElement>) => {
// //     const h = hold.current;
// //     if (h && Math.hypot(e.clientX - h.x, e.clientY - h.y) > HOLD_SLOP) cancelHold();
// //   };

// //   useEffect(() => cancelHold, []);

// //   // Click / tap anywhere outside the reaction options (or press Esc) closes them
// //   useEffect(() => {
// //     if (!picker) return;
// //     const away = (e: PointerEvent) => {
// //       if (!(e.target as HTMLElement).closest("[data-reactions]")) setPicker(null);
// //     };
// //     const esc = (e: KeyboardEvent) => e.key === "Escape" && setPicker(null);
// //     document.addEventListener("pointerdown", away);
// //     document.addEventListener("keydown", esc);
// //     return () => {
// //       document.removeEventListener("pointerdown", away);
// //       document.removeEventListener("keydown", esc);
// //     };
// //   }, [picker]);

// //   useEffect(() => {
// //     end.current?.scrollIntoView({ block: "end" });
// //   }, [messages, status, typing, replyTo]);

// //   // Drop reply / open reactions / reset seen tracker when the conversation changes
// //   useEffect(() => {
// //     if (status !== "connected") {
// //       setReplyTo(null);
// //       setPicker(null);
// //       seenMsgIds.current.clear();
// //       initializedMsgs.current = false;
// //     }
// //   }, [status]);

// //   const [label, dot] = LABEL[status];
// //   const talking = status === "connected" || status === "left" || messages.length > 0;
// //   const iSentSomething = messages.some((m) => m.mine);
// //   const canAct = status === "connected";

// //   const startReply = (m: Message) => {
// //     setReplyTo({ id: m.id, preview: previewOf(m), mine: m.mine });
// //     setPicker(null);
// //     if (!muted) chatSound.reply();
// //   };

// //   const handleTyping = (isTyping: boolean) => {
// //     if (!muted && isTyping) chatSound.typing();
// //     sendTyping(isTyping);
// //   };

// //   const jumpTo = (id: string) => {
// //     const el = document.getElementById(`msg-${id}`);
// //     el?.scrollIntoView({ behavior: "smooth", block: "center" });
// //     el?.classList.add("ring-2", "ring-violet/60", "dark:ring-white/50");
// //     setTimeout(() => el?.classList.remove("ring-2", "ring-violet/60", "dark:ring-white/50"), 1200);
// //   };

// //   // Tapping a button in the composer must not take focus away from the text box,
// //   // otherwise the phone keyboard closes.
// //   const keepKeyboard = (e: ReactMouseEvent<HTMLDivElement>) => {
// //     const a = document.activeElement;
// //     const typingNow = a instanceof HTMLElement && a.matches("textarea, input");
// //     if (typingNow && (e.target as HTMLElement).closest("button")) e.preventDefault();
// //   };

// //   // After sending text, put the cursor back so the keyboard stays open
// //   const refocus = () =>
// //     composerBox.current
// //       ?.querySelector<HTMLElement>("textarea, input:not([type=file]):not([type=button])")
// //       ?.focus({ preventScroll: true });

// //   return (
// //     <div className="relative h-dvh overflow-hidden">
// //       {/* Background glow (static) */}
// //       <div aria-hidden className="pointer-events-none absolute inset-0">
// //         <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-violet opacity-20 blur-3xl" />
// //         <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue opacity-15 blur-3xl" />
// //       </div>

// //       <main className="relative mx-auto flex h-full max-w-2xl flex-col pt-[env(safe-area-inset-top)]">
// //         {/* Header (relative z-20 keeps the theme dropdown above the messages) */}
// //         <header className="relative z-20 flex items-center justify-between gap-2 border-b border-black/10 bg-panel/70 px-3 py-2.5 backdrop-blur dark:border-white/10 dark:bg-white/5">
// //           <div className="flex min-w-0 items-center gap-2.5">
// //             <Orbs size="h-8 w-8" />
// //             <h1 className="font-bold tracking-tight">AddaX</h1>
// //           </div>
// //           <div className="flex shrink-0 items-center gap-2">
// //             <button
// //               type="button"
// //               onClick={toggleMute}
// //               aria-label={muted ? "Unmute chat sounds" : "Mute chat sounds"}
// //               aria-pressed={muted}
// //               title={muted ? "Sound off (click to unmute)" : "Sound on (click to mute)"}
// //               className="btn quiet !px-2.5 !py-2"
// //             >
// //               {muted ? <VolumeX size={16} className="text-mist" /> : <Volume2 size={16} />}
// //             </button>
// //             <ThemePicker />
// //             {/* Disabled while searching, so repeated clicks do nothing */}
// //             <button
// //               onClick={start}
// //               disabled={status === "searching" || status === "reconnecting"}
// //               aria-label="Next"
// //               className="btn primary !px-3 !py-2 sm:!px-4"
// //             >
// //               <SkipForward size={16} />
// //               <span className="hidden sm:inline">Next</span>
// //             </button>
// //             <button onClick={exit} aria-label="Exit" className="btn quiet !px-3 !py-2 sm:!px-4">
// //               <LogOut size={16} />
// //               <span className="hidden sm:inline">Exit</span>
// //             </button>
// //           </div>
// //         </header>

// //         {/* Status bar: always fully visible, also on small phones */}
// //         <div
// //           role="status"
// //           className="relative z-10 flex items-center justify-center gap-2 border-b border-black/5 bg-panel/60 px-3 py-1.5 text-xs text-mist dark:border-white/5 dark:bg-white/5"
// //         >
// //           <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
// //           <span>{label}</span>
// //           {online > 0 && (
// //             <>
// //               <span>·</span>
// //               <span className="text-emerald-600 dark:text-emerald-400">{online} online</span>
// //             </>
// //           )}
// //         </div>

// //         {/* Messages */}
// //         <section aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto overflow-x-hidden p-4">
// //           {/* Searching / reconnecting / error */}
// //           {!talking && (
// //             <div className="m-auto flex flex-col items-center gap-6 text-center">
// //               <Orbs searching={status === "searching" || status === "reconnecting"} />
// //               <p className="text-lg font-semibold">
// //                 {status === "error"
// //                   ? notice
// //                   : status === "reconnecting"
// //                     ? "Reconnecting…"
// //                     : "Finding someone for you..."}
// //               </p>
// //               <button onClick={status === "error" ? start : exit} className="btn quiet">
// //                 {status === "error" ? "Try again" : "Cancel"}
// //               </button>
// //             </div>
// //           )}

// //           {/* Just connected: quick messages */}
// //           {status === "connected" && !messages.length && (
// //             <div className="m-auto flex w-full max-w-sm flex-col items-center gap-4 rounded-3xl border border-black/10 bg-panel/80 p-6 text-center backdrop-blur dark:border-white/10 dark:bg-white/5">
// //               <p className="text-lg font-semibold">Say hello 👋</p>
// //               <div className="flex flex-wrap justify-center gap-2">
// //                 {QUICK_REPLIES.map((q) => (
// //                   <button
// //                     key={q}
// //                     onClick={() => sendText(q)}
// //                     className="rounded-full border border-black/15 bg-panel px-4 py-2 text-sm dark:border-white/15"
// //                   >
// //                     {q}
// //                   </button>
// //                 ))}
// //               </div>
// //               <p className="text-xs text-mist">Swipe a message to reply, hold it to react</p>
// //             </div>
// //           )}

// //           {/* Stranger spoke first: keep chips until you reply */}
// //           {status === "connected" && messages.length > 0 && !iSentSomething && (
// //             <div className="flex flex-wrap justify-center gap-2">
// //               {QUICK_REPLIES.slice(0, 4).map((q) => (
// //                 <button
// //                   key={q}
// //                   onClick={() => sendText(q)}
// //                   className="rounded-full border border-black/15 bg-panel px-3 py-1.5 text-xs dark:border-white/15"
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
// //             const wasBlocked = m.delivery === "failed" && m.error?.startsWith("Blocked: ");

// //             return (
// //               <div
// //                 key={m.id}
// //                 className={`flex max-w-[90%] flex-col ${m.mine ? "items-end self-end" : "items-start self-start"}`}
// //               >
// //                 <SwipeRow dir={m.mine ? -1 : 1} enabled={showActions} onReply={() => startReply(m)}>
// //                   {/* Bubble + reply icon side by side */}
// //                   <div className={`flex items-center gap-1.5 ${m.mine ? "flex-row-reverse" : ""}`}>
// //                     <div
// //                       id={`msg-${m.id}`}
// //                       onPointerDown={showActions ? (e) => holdStart(e, m.id) : undefined}
// //                       onPointerMove={holdMove}
// //                       onPointerUp={cancelHold}
// //                       onPointerCancel={cancelHold}
// //                       onPointerLeave={cancelHold}
// //                       onContextMenu={(e) => {
// //                         if (!showActions) return;
// //                         e.preventDefault();
// //                         setPicker(m.id);
// //                       }}
// //                       className={`relative min-w-0 rounded-2xl px-4 py-2.5 shadow-sm [-webkit-touch-callout:none] [@media(pointer:coarse)]:select-none ${m.mine
// //                         ? "rounded-br-md bg-gradient-to-br from-violet to-blue text-white"
// //                         : "rounded-bl-md border border-black/10 bg-panel dark:border-white/10"
// //                         } ${hasReaction ? "mb-3" : ""}`}
// //                     >
// //                       {/* Quoted message */}
// //                       {m.replyTo && (
// //                         <button
// //                           onClick={() => jumpTo(m.replyTo!.id)}
// //                           className={`mb-2 block w-full rounded-lg border-l-2 px-2.5 py-1.5 text-left text-xs ${m.mine
// //                             ? "border-white/70 bg-black/25 text-white"
// //                             : "border-violet bg-black/5 dark:border-white/70 dark:bg-black/25"
// //                             }`}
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
// //                           className={`absolute -bottom-3 flex gap-0.5 rounded-full border border-black/15 bg-panel px-1.5 py-0.5 text-sm shadow dark:border-white/15 dark:bg-black ${m.mine ? "right-2" : "left-2"
// //                             }`}
// //                         >
// //                           {theirReaction && <span>{theirReaction}</span>}
// //                           {mineReaction && mineReaction !== theirReaction && <span>{mineReaction}</span>}
// //                         </span>
// //                       )}
// //                     </div>

// //                     {/* Reply icon */}
// //                     {showActions && (
// //                       <div className="flex shrink-0 items-center gap-0.5 self-center text-mist">
// //                         <button
// //                           onClick={() => startReply(m)}
// //                           aria-label="Reply"
// //                           title="Reply"
// //                           className="rounded-full p-1.5 hover:bg-black/10 hover:text-current dark:hover:bg-white/10 dark:hover:text-white"
// //                         >
// //                           <Reply size={16} />
// //                         </button>
// //                       </div>
// //                     )}
// //                   </div>
// //                 </SwipeRow>

// //                 {/* Reaction options (hold a message to open) */}
// //                 {picker === m.id && (
// //                   <div
// //                     data-reactions
// //                     className="mt-1.5 flex items-center gap-1 rounded-full border border-black/10 bg-panel px-2 py-1 shadow-lg dark:border-white/10"
// //                   >
// //                     {REACTIONS.map((e) => (
// //                       <button
// //                         key={e}
// //                         onClick={() => {
// //                           react(m.id, e);
// //                           setPicker(null);
// //                         }}
// //                         className={`rounded-full px-1 text-lg ${mineReaction === e ? "bg-black/10 dark:bg-white/15" : ""}`}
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

// //                 {/* Blocked by the chat rules: say why, no Retry (it would be blocked again) */}
// //                 {wasBlocked && <p className="max-w-[16rem] text-xs text-red-500 dark:text-red-400">{m.error!.slice(9)}</p>}
// //                 {m.delivery === "failed" && !wasBlocked && (
// //                   <button
// //                     onClick={() => retry(m)}
// //                     disabled={status !== "connected"}
// //                     className="text-xs text-amber-600 underline dark:text-amber-300"
// //                   >
// //                     {m.error} Retry
// //                   </button>
// //                 )}
// //               </div>
// //             );
// //           })}

// //           {status === "left" && (
// //             <div className="flex flex-col items-center gap-3 self-center rounded-2xl border border-black/10 bg-panel/80 px-5 py-4 text-center text-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
// //               <p>Stranger disconnected. Meet someone new or go back.</p>
// //               <div className="flex items-center gap-2">
// //                 <button
// //                   type="button"
// //                   onClick={start}
// //                   className="btn primary !px-4 !py-2 text-xs sm:text-sm"
// //                 >
// //                   <SkipForward size={15} />
// //                   Next
// //                 </button>
// //                 <button
// //                   type="button"
// //                   onClick={exit}
// //                   className="btn quiet border border-black/10 !px-4 !py-2 text-xs dark:border-white/10 sm:text-sm"
// //                 >
// //                   <LogOut size={15} />
// //                   Back
// //                 </button>
// //               </div>
// //             </div>
// //           )}

// //           {talking && status === "error" && (
// //             <p className="self-center text-sm text-red-600 dark:text-red-300">{notice}</p>
// //           )}

// //           {status === "connected" && typing && (
// //             <p className="self-start rounded-full border border-black/10 bg-panel/70 px-3 py-1 text-xs text-mist dark:border-white/10 dark:bg-white/5">
// //               Stranger is typing…
// //             </p>
// //           )}

// //           <div ref={end} />
// //         </section>

// //         {/* Composer */}
// //         {status === "connected" && (
// //           <div className="border-t border-black/10 bg-panel/70 backdrop-blur dark:border-white/10 dark:bg-white/5">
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
// //                   className="p-1 text-mist hover:text-current dark:hover:text-white"
// //                 >
// //                   <X size={16} />
// //                 </button>
// //               </div>
// //             )}

// //             {/* Voice messages stay off until both people agree */}
// //             <div className="flex items-center justify-between gap-2 px-3 pt-2 text-xs">
// //               {voice === "off" && (
// //                 <button
// //                   onClick={askVoice}
// //                   className="flex items-center gap-1.5 text-mist hover:text-current dark:hover:text-white"
// //                 >
// //                   <Mic size={14} />
// //                   Ask to send voice messages
// //                 </button>
// //               )}
// //               {voice === "asking" && (
// //                 <>
// //                   <span className="text-mist">Waiting for Stranger to accept voice…</span>
// //                   <button onClick={stopVoice} className="underline">Cancel</button>
// //                 </>
// //               )}
// //               {voice === "incoming" && (
// //                 <>
// //                   <span>Stranger wants to use voice messages</span>
// //                   <span className="flex gap-2">
// //                     <button onClick={() => answerVoice(true)} className="rounded-full bg-violet px-3 py-1 text-white">Accept</button>
// //                     <button onClick={() => answerVoice(false)} className="rounded-full bg-panel px-3 py-1">Decline</button>
// //                   </span>
// //                 </>
// //               )}
// //               {voice === "declined" && (
// //                 <>
// //                   <span className="text-mist">Stranger declined voice messages.</span>
// //                   <button onClick={askVoice} className="underline">Ask again</button>
// //                 </>
// //               )}
// //               {voice === "on" && (
// //                 <>
// //                   <span className="text-emerald-600 dark:text-emerald-400">Voice messages on</span>
// //                   <button onClick={stopVoice} className="underline">Turn off</button>
// //                 </>
// //               )}
// //             </div>

// //             <div ref={composerBox} onMouseDown={keepKeyboard}>
// //               <Composer
// //                 voiceOn={voice === "on"}
// //                 onText={(t: string) => {
// //                   sendText(t, replyTo ?? undefined);
// //                   setReplyTo(null);
// //                   refocus();
// //                 }}
// //                 onVoice={(blob: Blob, duration: number) => {
// //                   sendVoice(blob, duration, replyTo ?? undefined);
// //                   setReplyTo(null);
// //                 }}
// //                 onTyping={handleTyping}
// //               />
// //             </div>
// //           </div>
// //         )}
// //       </main>
// //     </div>
// //   );
// // }




// "use client";
// import { useEffect, useRef, useState } from "react";
// import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, ReactNode } from "react";
// import { LogOut, Mic, Reply, SkipForward, Volume2, VolumeX, X } from "lucide-react";
// import type { useChat } from "@/lib/useChat";
// import type { Message, ReplyRef } from "@/lib/types";
// import { chatSound } from "@/lib/chatSound";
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
// const QUICK_REPLIES = [
//   "Hi 👋",
//   "Hello!",
//   "Tui ken aso?",
//   "Mamu ki hobor?",
//   "Tui honde?",
//   "Tui hothtun aishshu?",
//   "Ai gom asi",
//   "Where are you from?",
// ];
// // Must match the list on the server (server/chat.ts)
// const REACTIONS = ["❤️", "😂", "👍", "😮", "😢", "🔥"];

// const previewOf = (m: Message) => (m.kind === "text" ? m.text.slice(0, 80) : "🎤 Voice message");

// const THRESHOLD = 56; // px to drag before reply triggers
// const MAX = 80; // max drag distance
// const HOLD_MS = 450; // press-and-hold time to open reactions
// const HOLD_SLOP = 10; // px the finger may move while holding
// const MUTE_KEY = "addax_chat_muted";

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
//         className={`absolute top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-violet/20 text-violet dark:bg-white/15 dark:text-white ${dir === 1 ? "left-0" : "right-0"
//           }`}
//         style={{ opacity: Math.min(d / THRESHOLD, 1), transform: `translateY(-50%) scale(${0.6 + Math.min(d / THRESHOLD, 1) * 0.4})` }}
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
//   voice,
//   sendTyping,
//   askVoice,
//   answerVoice,
//   stopVoice,
//   start,
//   exit,
//   sendText,
//   sendVoice,
//   react,
//   retry,
// }: ReturnType<typeof useChat>) {
//   const end = useRef<HTMLDivElement>(null);
//   const composerBox = useRef<HTMLDivElement>(null);
//   const [picker, setPicker] = useState<string | null>(null); // message whose reactions are open
//   const [replyTo, setReplyTo] = useState<ReplyRef | null>(null);
//   const [muted, setMuted] = useState(false);

//   // Load mute preference from localStorage on client
//   useEffect(() => {
//     try {
//       setMuted(localStorage.getItem(MUTE_KEY) === "1");
//     } catch {
//       // ignore storage errors
//     }
//   }, []);

//   const toggleMute = () => {
//     setMuted((prev) => {
//       const next = !prev;
//       try {
//         localStorage.setItem(MUTE_KEY, next ? "1" : "0");
//       } catch {
//         // ignore storage errors
//       }
//       return next;
//     });
//   };

//   // --- incoming message sound tracking ---
//   const seenMsgIds = useRef<Set<string>>(new Set());
//   const initializedMsgs = useRef(false);

//   useEffect(() => {
//     if (!initializedMsgs.current) {
//       messages.forEach((m) => seenMsgIds.current.add(m.id));
//       initializedMsgs.current = true;
//       return;
//     }

//     let hasNewIncoming = false;
//     for (const m of messages) {
//       if (!seenMsgIds.current.has(m.id)) {
//         seenMsgIds.current.add(m.id);
//         if (!m.mine && m.delivery !== "failed") {
//           hasNewIncoming = true;
//         }
//       }
//     }

//     if (hasNewIncoming && status === "connected" && !muted) {
//       chatSound.incoming();
//     }
//   }, [messages, status, muted]);

//   // --- press-and-hold to open reactions ---
//   const hold = useRef<{ timer: ReturnType<typeof setTimeout>; x: number; y: number } | null>(null);

//   const cancelHold = () => {
//     if (hold.current) clearTimeout(hold.current.timer);
//     hold.current = null;
//   };

//   const holdStart = (e: ReactPointerEvent<HTMLElement>, id: string) => {
//     cancelHold();
//     hold.current = {
//       x: e.clientX,
//       y: e.clientY,
//       timer: setTimeout(() => {
//         hold.current = null;
//         setPicker(id);
//         navigator.vibrate?.(15);
//       }, HOLD_MS),
//     };
//   };

//   const holdMove = (e: ReactPointerEvent<HTMLElement>) => {
//     const h = hold.current;
//     if (h && Math.hypot(e.clientX - h.x, e.clientY - h.y) > HOLD_SLOP) cancelHold();
//   };

//   useEffect(() => cancelHold, []);

//   // Click / tap anywhere outside the reaction options (or press Esc) closes them
//   useEffect(() => {
//     if (!picker) return;
//     const away = (e: PointerEvent) => {
//       if (!(e.target as HTMLElement).closest("[data-reactions]")) setPicker(null);
//     };
//     const esc = (e: KeyboardEvent) => e.key === "Escape" && setPicker(null);
//     document.addEventListener("pointerdown", away);
//     document.addEventListener("keydown", esc);
//     return () => {
//       document.removeEventListener("pointerdown", away);
//       document.removeEventListener("keydown", esc);
//     };
//   }, [picker]);

//   useEffect(() => {
//     end.current?.scrollIntoView({ block: "end" });
//   }, [messages, status, typing, replyTo]);

//   // Drop reply / open reactions / reset seen tracker when the conversation changes
//   useEffect(() => {
//     if (status !== "connected") {
//       setReplyTo(null);
//       setPicker(null);
//       seenMsgIds.current.clear();
//       initializedMsgs.current = false;
//     }
//   }, [status]);

//   const [label, dot] = LABEL[status];
//   const talking = status === "connected" || status === "left" || messages.length > 0;
//   const iSentSomething = messages.some((m) => m.mine);
//   const canAct = status === "connected";

//   const startReply = (m: Message) => {
//     setReplyTo({ id: m.id, preview: previewOf(m), mine: m.mine });
//     setPicker(null);
//     if (!muted) chatSound.reply();
//   };

//   const handleTyping = (isTyping: boolean) => {
//     if (!muted && isTyping) chatSound.typing();
//     sendTyping(isTyping);
//   };

//   const jumpTo = (id: string) => {
//     const el = document.getElementById(`msg-${id}`);
//     el?.scrollIntoView({ behavior: "smooth", block: "center" });
//     el?.classList.add("ring-2", "ring-violet/60", "dark:ring-white/50");
//     setTimeout(() => el?.classList.remove("ring-2", "ring-violet/60", "dark:ring-white/50"), 1200);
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
//         <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-violet opacity-20 blur-3xl" />
//         <div className="absolute -bottom-28 -right-24 h-80 w-80 rounded-full bg-blue opacity-15 blur-3xl" />
//       </div>

//       <main className="relative mx-auto flex h-full max-w-2xl flex-col pt-[env(safe-area-inset-top)]">
//         {/* Floating header: title + live status in one card (z-20 keeps the theme dropdown on top) */}
//         <header className="relative z-20 mx-3 mt-2 flex items-center justify-between gap-2 rounded-2xl border border-black/10 bg-panel/70 px-3 py-2 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5">
//           <div className="flex min-w-0 items-center gap-2.5">
//             <Orbs size="h-9 w-9" />
//             <div className="min-w-0 leading-tight">
//               <h1 className="truncate text-base font-bold tracking-tight">AddaX</h1>
//               {label && (
//                 <p role="status" className="flex items-center gap-1.5 text-[11px] text-mist">
//                   <span
//                     className={`h-1.5 w-1.5 shrink-0 rounded-full ${dot} ${status === "searching" || status === "reconnecting" ? "animate-pulse" : ""
//                       }`}
//                   />
//                   <span className="truncate">{label}</span>
//                   {online > 0 && (
//                     <>
//                       <span aria-hidden>·</span>
//                       <span className="shrink-0 text-emerald-600 dark:text-emerald-400">{online} online</span>
//                     </>
//                   )}
//                 </p>
//               )}
//             </div>
//           </div>
//           <div className="flex shrink-0 items-center gap-1.5">
//             <button
//               type="button"
//               onClick={toggleMute}
//               aria-label={muted ? "Unmute chat sounds" : "Mute chat sounds"}
//               aria-pressed={muted}
//               title={muted ? "Sound off (click to unmute)" : "Sound on (click to mute)"}
//               className="btn quiet !px-2.5 !py-2"
//             >
//               {muted ? <VolumeX size={16} className="text-mist" /> : <Volume2 size={16} />}
//             </button>
//             <ThemePicker />
//             {/* Disabled while searching, so repeated clicks do nothing */}
//             <button
//               onClick={start}
//               disabled={status === "searching" || status === "reconnecting"}
//               aria-label="Next"
//               className="btn primary !px-3 !py-2 shadow-md shadow-violet/30 sm:!px-4"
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

//         {/* Messages */}
//         <section aria-live="polite" className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden px-4 pb-3 pt-4">
//           {/* Searching / reconnecting / error */}
//           {!talking && (
//             <div className="m-auto flex flex-col items-center gap-6 text-center">
//               <Orbs searching={status === "searching" || status === "reconnecting"} />
//               <p className="text-lg font-semibold">
//                 {status === "error"
//                   ? notice
//                   : status === "reconnecting"
//                     ? "Reconnecting…"
//                     : "Finding someone for you..."}
//               </p>
//               <button onClick={status === "error" ? start : exit} className="btn quiet">
//                 {status === "error" ? "Try again" : "Cancel"}
//               </button>
//             </div>
//           )}

//           {/* Just connected: quick messages */}
//           {status === "connected" && !messages.length && (
//             <div className="m-auto flex w-full max-w-sm flex-col items-center gap-4 rounded-[2rem] border border-black/10 bg-panel/80 p-6 text-center shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-white/5">
//               <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet to-blue text-2xl shadow-lg shadow-violet/30">
//                 👋
//               </div>
//               <div>
//                 <p className="text-lg font-semibold">You’re connected</p>
//                 <p className="text-sm text-mist">Say hello to start the conversation</p>
//               </div>
//               <div className="flex flex-wrap justify-center gap-2">
//                 {QUICK_REPLIES.map((q) => (
//                   <button
//                     key={q}
//                     onClick={() => sendText(q)}
//                     className="rounded-full border border-violet/30 bg-violet/10 px-3.5 py-1.5 text-sm transition hover:bg-violet/20 active:scale-95"
//                   >
//                     {q}
//                   </button>
//                 ))}
//               </div>
//               <p className="text-xs text-mist">Swipe a message to reply, hold it to react</p>
//             </div>
//           )}

//           {messages.map((m, i) => {
//             const prev = messages[i - 1];
//             const next = messages[i + 1];
//             const sameAsPrev = !!prev && prev.mine === m.mine;
//             const sameAsNext = !!next && next.mine === m.mine;

//             const mineReaction = m.reactions?.mine;
//             const theirReaction = m.reactions?.theirs;
//             const hasReaction = Boolean(mineReaction || theirReaction);
//             const showActions = canAct && m.delivery !== "failed";
//             const wasBlocked = m.delivery === "failed" && m.error?.startsWith("Blocked: ");

//             // Messages from the same person stack tightly, with softer inner corners
//             const corners = m.mine
//               ? `rounded-3xl ${sameAsPrev ? "rounded-tr-lg" : ""} ${sameAsNext ? "rounded-br-lg" : "rounded-br-md"}`
//               : `rounded-3xl ${sameAsPrev ? "rounded-tl-lg" : ""} ${sameAsNext ? "rounded-bl-lg" : "rounded-bl-md"}`;

//             return (
//               <div
//                 key={m.id}
//                 className={`group flex max-w-[88%] flex-col ${i === 0 ? "" : sameAsPrev ? "mt-1" : "mt-4"} ${m.mine ? "items-end self-end" : "items-start self-start"
//                   }`}
//               >
//                 <SwipeRow dir={m.mine ? -1 : 1} enabled={showActions} onReply={() => startReply(m)}>
//                   {/* Bubble + reply icon side by side */}
//                   <div className={`flex items-center gap-1.5 ${m.mine ? "flex-row-reverse" : ""}`}>
//                     <div
//                       id={`msg-${m.id}`}
//                       onPointerDown={showActions ? (e) => holdStart(e, m.id) : undefined}
//                       onPointerMove={holdMove}
//                       onPointerUp={cancelHold}
//                       onPointerCancel={cancelHold}
//                       onPointerLeave={cancelHold}
//                       onContextMenu={(e) => {
//                         if (!showActions) return;
//                         e.preventDefault();
//                         setPicker(m.id);
//                       }}
//                       className={`relative min-w-0 px-4 py-2.5 text-[15px] leading-relaxed [-webkit-touch-callout:none] [@media(pointer:coarse)]:select-none ${corners} ${m.mine
//                         ? "bg-gradient-to-br from-violet to-blue text-white shadow-md shadow-violet/25"
//                         : "border border-black/10 bg-panel shadow-sm dark:border-white/10"
//                         } ${hasReaction ? "mb-3" : ""}`}
//                     >
//                       {/* Quoted message */}
//                       {m.replyTo && (
//                         <button
//                           onClick={() => jumpTo(m.replyTo!.id)}
//                           className={`mb-2 block w-full rounded-xl border-l-[3px] px-2.5 py-1.5 text-left text-xs ${m.mine
//                             ? "border-white/70 bg-black/25 text-white"
//                             : "border-violet bg-violet/10 dark:border-white/70 dark:bg-black/25"
//                             }`}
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
//                           className={`absolute -bottom-3.5 flex gap-0.5 rounded-full border border-black/10 bg-panel px-1.5 py-0.5 text-sm shadow-md dark:border-white/15 dark:bg-night ${m.mine ? "right-3" : "left-3"
//                             }`}
//                         >
//                           {theirReaction && <span>{theirReaction}</span>}
//                           {mineReaction && mineReaction !== theirReaction && <span>{mineReaction}</span>}
//                         </span>
//                       )}
//                     </div>

//                     {/* Reply icon: only on hover for mouse users, touch uses swipe */}
//                     {showActions && (
//                       <div className="flex shrink-0 items-center self-center text-mist opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100 [@media(pointer:coarse)]:hidden">
//                         <button
//                           onClick={() => startReply(m)}
//                           aria-label="Reply"
//                           title="Reply"
//                           className="rounded-full p-1.5 hover:bg-black/10 hover:text-current dark:hover:bg-white/10 dark:hover:text-white"
//                         >
//                           <Reply size={16} />
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 </SwipeRow>

//                 {/* Reaction options (hold a message to open) */}
//                 {picker === m.id && (
//                   <div
//                     data-reactions
//                     className="mt-2 flex items-center gap-0.5 rounded-full border border-black/10 bg-panel px-2 py-1 shadow-xl dark:border-white/10"
//                   >
//                     {REACTIONS.map((e) => (
//                       <button
//                         key={e}
//                         onClick={() => {
//                           react(m.id, e);
//                           setPicker(null);
//                         }}
//                         className={`rounded-full px-1.5 py-0.5 text-xl transition hover:scale-125 active:scale-95 ${mineReaction === e ? "bg-violet/20 dark:bg-white/15" : ""
//                           }`}
//                       >
//                         {e}
//                       </button>
//                     ))}
//                   </div>
//                 )}

//                 {/* Time only under the last message of a group */}
//                 {(!sameAsNext || m.delivery === "failed") && (
//                   <p className={`mt-1 px-1 text-[10px] text-mist ${hasReaction ? "mt-2.5" : ""}`}>
//                     {new Date(m.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
//                     {m.mine &&
//                       m.delivery !== "failed" &&
//                       `, ${m.seen ? "seen" : m.delivery === "delivered" ? "delivered" : "sending"}`}
//                   </p>
//                 )}

//                 {/* Blocked by the chat rules: say why, no Retry (it would be blocked again) */}
//                 {wasBlocked && <p className="max-w-[16rem] text-xs text-red-500 dark:text-red-400">{m.error!.slice(9)}</p>}
//                 {m.delivery === "failed" && !wasBlocked && (
//                   <button
//                     onClick={() => retry(m)}
//                     disabled={status !== "connected"}
//                     className="text-xs text-amber-600 underline dark:text-amber-300"
//                   >
//                     {m.error} Retry
//                   </button>
//                 )}
//               </div>
//             );
//           })}

//           {/* Stranger spoke first: keep chips until you reply */}
//           {status === "connected" && messages.length > 0 && !iSentSomething && (
//             <div className="mt-4 flex flex-wrap justify-center gap-2">
//               {QUICK_REPLIES.slice(0, 4).map((q) => (
//                 <button
//                   key={q}
//                   onClick={() => sendText(q)}
//                   className="rounded-full border border-violet/30 bg-violet/10 px-3 py-1.5 text-xs transition hover:bg-violet/20 active:scale-95"
//                 >
//                   {q}
//                 </button>
//               ))}
//             </div>
//           )}

//           {status === "left" && (
//             <div className="mt-5 flex flex-col items-center gap-3 self-center rounded-3xl border border-black/10 bg-panel/80 px-5 py-4 text-center text-sm shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-white/5">
//               <p className="text-mist">Stranger disconnected. Meet someone new or go back.</p>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={start}
//                   className="btn primary !px-4 !py-2 text-xs sm:text-sm"
//                 >
//                   <SkipForward size={15} />
//                   Next
//                 </button>
//                 <button
//                   type="button"
//                   onClick={exit}
//                   className="btn quiet border border-black/10 !px-4 !py-2 text-xs dark:border-white/10 sm:text-sm"
//                 >
//                   <LogOut size={15} />
//                   Back
//                 </button>
//               </div>
//             </div>
//           )}

//           {talking && status === "error" && (
//             <p className="mt-4 self-center text-sm text-red-600 dark:text-red-300">{notice}</p>
//           )}

//           {/* Typing indicator: three bouncing dots */}
//           {status === "connected" && typing && (
//             <div
//               className="mt-3 flex items-center gap-1 self-start rounded-3xl rounded-bl-md border border-black/10 bg-panel px-4 py-3 shadow-sm dark:border-white/10"
//               role="status"
//             >
//               <span className="sr-only">Stranger is typing</span>
//               {[0, 150, 300].map((delay) => (
//                 <span
//                   key={delay}
//                   aria-hidden
//                   className="h-1.5 w-1.5 animate-bounce rounded-full bg-mist"
//                   style={{ animationDelay: `${delay}ms` }}
//                 />
//               ))}
//             </div>
//           )}

//           <div ref={end} />
//         </section>

//         {/* Composer: floating card */}
//         {status === "connected" && (
//           <div className="px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1">
//             <div className="rounded-3xl border border-black/10 bg-panel/80 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-white/5">
//               {/* "Replying to" bar, sits right above the composer */}
//               {replyTo && (
//                 <div className="mx-3 mt-3 flex items-center gap-2 rounded-2xl border-l-[3px] border-violet bg-violet/10 px-3 py-2 text-xs dark:bg-white/5">
//                   <Reply size={14} className="shrink-0 text-mist" />
//                   <div className="min-w-0 flex-1">
//                     <p className="font-semibold">Replying to {replyTo.mine ? "yourself" : "Stranger"}</p>
//                     <p className="truncate text-mist">{replyTo.preview}</p>
//                   </div>
//                   <button
//                     onClick={() => setReplyTo(null)}
//                     aria-label="Cancel reply"
//                     className="rounded-full p-1 text-mist hover:bg-black/10 hover:text-current dark:hover:bg-white/10 dark:hover:text-white"
//                   >
//                     <X size={16} />
//                   </button>
//                 </div>
//               )}

//               {/* Voice messages stay off until both people agree */}
//               <div className="flex items-center justify-between gap-2 px-4 pt-2.5 text-xs">
//                 {voice === "off" && (
//                   <button
//                     onClick={askVoice}
//                     className="flex items-center gap-1.5 rounded-full bg-violet/10 px-2.5 py-1 text-mist transition hover:bg-violet/20 hover:text-current dark:hover:text-white"
//                   >
//                     <Mic size={13} />
//                     Ask to send voice messages
//                   </button>
//                 )}
//                 {voice === "asking" && (
//                   <>
//                     <span className="text-mist">Waiting for Stranger to accept voice…</span>
//                     <button onClick={stopVoice} className="underline">Cancel</button>
//                   </>
//                 )}
//                 {voice === "incoming" && (
//                   <>
//                     <span>Stranger wants to use voice messages</span>
//                     <span className="flex gap-2">
//                       <button onClick={() => answerVoice(true)} className="rounded-full bg-violet px-3 py-1 text-white">Accept</button>
//                       <button onClick={() => answerVoice(false)} className="rounded-full bg-panel px-3 py-1 ring-1 ring-black/10 dark:ring-white/10">Decline</button>
//                     </span>
//                   </>
//                 )}
//                 {voice === "declined" && (
//                   <>
//                     <span className="text-mist">Stranger declined voice messages.</span>
//                     <button onClick={askVoice} className="underline">Ask again</button>
//                   </>
//                 )}
//                 {voice === "on" && (
//                   <>
//                     <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
//                       <Mic size={13} />
//                       Voice messages on
//                     </span>
//                     <button onClick={stopVoice} className="underline">Turn off</button>
//                   </>
//                 )}
//               </div>

//               <div ref={composerBox} onMouseDown={keepKeyboard}>
//                 <Composer
//                   voiceOn={voice === "on"}
//                   onText={(t: string) => {
//                     sendText(t, replyTo ?? undefined);
//                     setReplyTo(null);
//                     refocus();
//                   }}
//                   onVoice={(blob: Blob, duration: number) => {
//                     sendVoice(blob, duration, replyTo ?? undefined);
//                     setReplyTo(null);
//                   }}
//                   onTyping={handleTyping}
//                 />
//               </div>
//             </div>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }











"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { LogOut, Mic, Reply, SkipForward, Volume2, VolumeX, X } from "lucide-react";
import type { useChat } from "@/lib/useChat";
import type { Message, ReplyRef } from "@/lib/types";
import { chatSound } from "@/lib/chatSound";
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
const QUICK_REPLIES = [
  "Hi 👋",
  "Hello!",
  "Tui ken aso?",
  "Mamu ki hobor?",
  "Tui honde?",
  "Tui hothtun aishshu?",
  "Ai gom asi",
  "Where are you from?",
];
// Must match the list on the server (server/chat.ts)
const REACTIONS = ["❤️", "😂", "👍", "😮", "😢", "🔥"];

const previewOf = (m: Message) => (m.kind === "text" ? m.text.slice(0, 80) : "🎤 Voice message");

const THRESHOLD = 56; // px to drag before reply triggers
const MAX = 80; // max drag distance
const HOLD_MS = 450; // press-and-hold time to open reactions
const HOLD_SLOP = 10; // px the finger may move while holding
const MUTE_KEY = "addax_chat_muted";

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
        className={`absolute top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-violet/20 text-violet dark:bg-white/15 dark:text-white ${dir === 1 ? "left-0" : "right-0"
          }`}
        style={{ opacity: Math.min(d / THRESHOLD, 1), transform: `translateY(-50%) scale(${0.6 + Math.min(d / THRESHOLD, 1) * 0.4})` }}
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
  voice,
  sendTyping,
  askVoice,
  answerVoice,
  stopVoice,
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
  const [muted, setMuted] = useState(false);

  // Load mute preference from localStorage on client
  useEffect(() => {
    try {
      setMuted(localStorage.getItem(MUTE_KEY) === "1");
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(MUTE_KEY, next ? "1" : "0");
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  // --- incoming message sound tracking ---
  const seenMsgIds = useRef<Set<string>>(new Set());
  const initializedMsgs = useRef(false);

  useEffect(() => {
    if (!initializedMsgs.current) {
      messages.forEach((m) => seenMsgIds.current.add(m.id));
      initializedMsgs.current = true;
      return;
    }

    let hasNewIncoming = false;
    for (const m of messages) {
      if (!seenMsgIds.current.has(m.id)) {
        seenMsgIds.current.add(m.id);
        if (!m.mine && m.delivery !== "failed") {
          hasNewIncoming = true;
        }
      }
    }

    if (hasNewIncoming && status === "connected" && !muted) {
      chatSound.incoming();
    }
  }, [messages, status, muted]);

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

  // Drop reply / open reactions / reset seen tracker when the conversation changes
  useEffect(() => {
    if (status !== "connected") {
      setReplyTo(null);
      setPicker(null);
      seenMsgIds.current.clear();
      initializedMsgs.current = false;
    }
  }, [status]);

  const [label, dot] = LABEL[status];
  const talking = status === "connected" || status === "left" || messages.length > 0;
  const iSentSomething = messages.some((m) => m.mine);
  const canAct = status === "connected";

  // Time shown once per minute, e.g. "04:50 PM"
  const timeOf = (m: Message) =>
    new Date(m.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  // "Seen / Delivered" only under my latest message
  const lastMineIdx = messages.map((x) => x.mine).lastIndexOf(true);

  const startReply = (m: Message) => {
    setReplyTo({ id: m.id, preview: previewOf(m), mine: m.mine });
    setPicker(null);
    if (!muted) chatSound.reply();
  };

  const handleTyping = (isTyping: boolean) => {
    if (!muted && isTyping) chatSound.typing();
    sendTyping(isTyping);
  };

  const jumpTo = (id: string) => {
    const el = document.getElementById(`msg-${id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    el?.classList.add("ring-2", "ring-violet/60", "dark:ring-white/50");
    setTimeout(() => el?.classList.remove("ring-2", "ring-violet/60", "dark:ring-white/50"), 1200);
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
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-violet opacity-20 blur-3xl" />
        <div className="absolute -bottom-28 -right-24 h-80 w-80 rounded-full bg-blue opacity-15 blur-3xl" />
      </div>

      <main className="relative mx-auto flex h-full max-w-2xl flex-col pt-[env(safe-area-inset-top)]">
        {/* Floating header: title + live status in one card (z-20 keeps the theme dropdown on top) */}
        <header className="relative z-20 mx-3 mt-2 flex items-center justify-between gap-2 rounded-2xl border border-black/10 bg-panel/70 px-3 py-2 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5">
          <div className="flex min-w-0 items-center gap-2.5">
            <Orbs size="h-9 w-9" />
            <div className="min-w-0 leading-tight">
              <h1 className="truncate text-base font-bold tracking-tight">AddaX</h1>
              {label && (
                <p role="status" className="flex items-center gap-1.5 text-[11px] text-mist">
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${dot} ${status === "searching" || status === "reconnecting" ? "animate-pulse" : ""
                      }`}
                  />
                  <span className="truncate">{label}</span>
                  {online > 0 && (
                    <>
                      <span aria-hidden>·</span>
                      <span className="shrink-0 text-emerald-600 dark:text-emerald-400">{online} online</span>
                    </>
                  )}
                </p>
              )}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute chat sounds" : "Mute chat sounds"}
              aria-pressed={muted}
              title={muted ? "Sound off (click to unmute)" : "Sound on (click to mute)"}
              className="btn quiet !px-2.5 !py-2"
            >
              {muted ? <VolumeX size={16} className="text-mist" /> : <Volume2 size={16} />}
            </button>
            <ThemePicker />
            {/* Disabled while searching, so repeated clicks do nothing */}
            <button
              onClick={start}
              disabled={status === "searching" || status === "reconnecting"}
              aria-label="Next"
              className="btn primary !px-3 !py-2 shadow-md shadow-violet/30 sm:!px-4"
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

        {/* Messages */}
        <section aria-live="polite" className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden px-4 pb-3 pt-4">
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
            <div className="m-auto flex w-full max-w-sm flex-col items-center gap-4 rounded-[2rem] border border-black/10 bg-panel/80 p-6 text-center shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-white/5">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet to-blue text-2xl shadow-lg shadow-violet/30">
                👋
              </div>
              <div>
                <p className="text-lg font-semibold">You’re connected</p>
                <p className="text-sm text-mist">Say hello to start the conversation</p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {QUICK_REPLIES.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendText(q)}
                    className="rounded-full border border-violet/30 bg-violet/10 px-3.5 py-1.5 text-sm transition hover:bg-violet/20 active:scale-95"
                  >
                    {q}
                  </button>
                ))}
              </div>
              <p className="text-xs text-mist">Swipe a message to reply, hold it to react</p>
            </div>
          )}

          {messages.map((m, i) => {
            const prev = messages[i - 1];
            const next = messages[i + 1];
            const newMinute = !prev || timeOf(prev) !== timeOf(m);
            const sameAsPrev = !!prev && prev.mine === m.mine && !newMinute;
            const sameAsNext = !!next && next.mine === m.mine && timeOf(next) === timeOf(m);

            const mineReaction = m.reactions?.mine;
            const theirReaction = m.reactions?.theirs;
            const hasReaction = Boolean(mineReaction || theirReaction);
            const showActions = canAct && m.delivery !== "failed";
            const wasBlocked = m.delivery === "failed" && m.error?.startsWith("Blocked: ");

            // Messages from the same person stack tightly, with softer inner corners
            const corners = m.mine
              ? `rounded-3xl ${sameAsPrev ? "rounded-tr-lg" : ""} ${sameAsNext ? "rounded-br-lg" : "rounded-br-md"}`
              : `rounded-3xl ${sameAsPrev ? "rounded-tl-lg" : ""} ${sameAsNext ? "rounded-bl-lg" : "rounded-bl-md"}`;

            return (
              <Fragment key={m.id}>
                {/* One time label per minute */}
                {newMinute && (
                  <div
                    className={`self-center rounded-full bg-panel/70 px-3 py-0.5 text-[11px] text-mist dark:bg-white/5 ${i === 0 ? "" : "mt-4"
                      }`}
                  >
                    {timeOf(m)}
                  </div>
                )}

                <div
                  className={`group flex max-w-[88%] flex-col ${newMinute ? "mt-2" : sameAsPrev ? "mt-1" : "mt-3"
                    } ${m.mine ? "items-end self-end" : "items-start self-start"}`}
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
                        className={`relative min-w-0 px-4 py-2.5 text-[15px] leading-relaxed [-webkit-touch-callout:none] [@media(pointer:coarse)]:select-none ${corners} ${m.mine
                          ? "bg-gradient-to-br from-violet to-blue text-white shadow-md shadow-violet/25"
                          : "border border-black/10 bg-panel shadow-sm dark:border-white/10"
                          } ${hasReaction ? "mb-3" : ""}`}
                      >
                        {/* Quoted message */}
                        {m.replyTo && (
                          <button
                            onClick={() => jumpTo(m.replyTo!.id)}
                            className={`mb-2 block w-full rounded-xl border-l-[3px] px-2.5 py-1.5 text-left text-xs ${m.mine
                              ? "border-white/70 bg-black/25 text-white"
                              : "border-violet bg-violet/10 dark:border-white/70 dark:bg-black/25"
                              }`}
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
                            className={`absolute -bottom-3.5 flex gap-0.5 rounded-full border border-black/10 bg-panel px-1.5 py-0.5 text-sm shadow-md dark:border-white/15 dark:bg-night ${m.mine ? "right-3" : "left-3"
                              }`}
                          >
                            {theirReaction && <span>{theirReaction}</span>}
                            {mineReaction && mineReaction !== theirReaction && <span>{mineReaction}</span>}
                          </span>
                        )}
                      </div>

                      {/* Reply icon: only on hover for mouse users, touch uses swipe */}
                      {showActions && (
                        <div className="flex shrink-0 items-center self-center text-mist opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100 [@media(pointer:coarse)]:hidden">
                          <button
                            onClick={() => startReply(m)}
                            aria-label="Reply"
                            title="Reply"
                            className="rounded-full p-1.5 hover:bg-black/10 hover:text-current dark:hover:bg-white/10 dark:hover:text-white"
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
                      className="mt-2 flex items-center gap-0.5 rounded-full border border-black/10 bg-panel px-2 py-1 shadow-xl dark:border-white/10"
                    >
                      {REACTIONS.map((e) => (
                        <button
                          key={e}
                          onClick={() => {
                            react(m.id, e);
                            setPicker(null);
                          }}
                          className={`rounded-full px-1.5 py-0.5 text-xl transition hover:scale-125 active:scale-95 ${mineReaction === e ? "bg-violet/20 dark:bg-white/15" : ""
                            }`}
                        >
                          {e}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Delivery status: only under my latest message */}
                  {i === lastMineIdx && m.delivery !== "failed" && (
                    <p className={`px-1 text-[10px] text-mist ${hasReaction ? "mt-2.5" : "mt-1"}`}>
                      {m.seen ? "Seen" : m.delivery === "delivered" ? "Delivered" : "Sending"}
                    </p>
                  )}

                  {/* Blocked by the chat rules: say why, no Retry (it would be blocked again) */}
                  {wasBlocked && <p className="max-w-[16rem] text-xs text-red-500 dark:text-red-400">{m.error!.slice(9)}</p>}
                  {m.delivery === "failed" && !wasBlocked && (
                    <button
                      onClick={() => retry(m)}
                      disabled={status !== "connected"}
                      className="text-xs text-amber-600 underline dark:text-amber-300"
                    >
                      {m.error} Retry
                    </button>
                  )}
                </div>
              </Fragment>
            );
          })}

          {/* Stranger spoke first: keep chips until you reply */}
          {status === "connected" && messages.length > 0 && !iSentSomething && (
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {QUICK_REPLIES.slice(0, 4).map((q) => (
                <button
                  key={q}
                  onClick={() => sendText(q)}
                  className="rounded-full border border-violet/30 bg-violet/10 px-3 py-1.5 text-xs transition hover:bg-violet/20 active:scale-95"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {status === "left" && (
            <div className="mt-5 flex flex-col items-center gap-3 self-center rounded-3xl border border-black/10 bg-panel/80 px-5 py-4 text-center text-sm shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-white/5">
              <p className="text-mist">Stranger disconnected. Meet someone new or go back.</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={start}
                  className="btn primary !px-4 !py-2 text-xs sm:text-sm"
                >
                  <SkipForward size={15} />
                  Next
                </button>
                <button
                  type="button"
                  onClick={exit}
                  className="btn quiet border border-black/10 !px-4 !py-2 text-xs dark:border-white/10 sm:text-sm"
                >
                  <LogOut size={15} />
                  Back
                </button>
              </div>
            </div>
          )}

          {talking && status === "error" && (
            <p className="mt-4 self-center text-sm text-red-600 dark:text-red-300">{notice}</p>
          )}

          {/* Typing indicator: three bouncing dots */}
          {status === "connected" && typing && (
            <div
              className="mt-3 flex items-center gap-1 self-start rounded-3xl rounded-bl-md border border-black/10 bg-panel px-4 py-3 shadow-sm dark:border-white/10"
              role="status"
            >
              <span className="sr-only">Stranger is typing</span>
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  aria-hidden
                  className="h-1.5 w-1.5 animate-bounce rounded-full bg-mist"
                  style={{ animationDelay: `${delay}ms` }}
                />
              ))}
            </div>
          )}

          <div ref={end} />
        </section>

        {/* Composer: floating card */}
        {status === "connected" && (
          <div className="px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1">
            <div className="rounded-3xl border border-black/10 bg-panel/80 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-white/5">
              {/* "Replying to" bar, sits right above the composer */}
              {replyTo && (
                <div className="mx-3 mt-3 flex items-center gap-2 rounded-2xl border-l-[3px] border-violet bg-violet/10 px-3 py-2 text-xs dark:bg-white/5">
                  <Reply size={14} className="shrink-0 text-mist" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">Replying to {replyTo.mine ? "yourself" : "Stranger"}</p>
                    <p className="truncate text-mist">{replyTo.preview}</p>
                  </div>
                  <button
                    onClick={() => setReplyTo(null)}
                    aria-label="Cancel reply"
                    className="rounded-full p-1 text-mist hover:bg-black/10 hover:text-current dark:hover:bg-white/10 dark:hover:text-white"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}

              {/* Voice messages stay off until both people agree */}
              <div className="flex items-center justify-between gap-2 px-4 pt-2.5 text-xs">
                {voice === "off" && (
                  <button
                    onClick={askVoice}
                    className="flex items-center gap-1.5 rounded-full bg-violet/10 px-2.5 py-1 text-mist transition hover:bg-violet/20 hover:text-current dark:hover:text-white"
                  >
                    <Mic size={13} />
                    Ask to send voice messages
                  </button>
                )}
                {voice === "asking" && (
                  <>
                    <span className="text-mist">Waiting for Stranger to accept voice…</span>
                    <button onClick={stopVoice} className="underline">Cancel</button>
                  </>
                )}
                {voice === "incoming" && (
                  <>
                    <span>Stranger wants to use voice messages</span>
                    <span className="flex gap-2">
                      <button onClick={() => answerVoice(true)} className="rounded-full bg-violet px-3 py-1 text-white">Accept</button>
                      <button onClick={() => answerVoice(false)} className="rounded-full bg-panel px-3 py-1 ring-1 ring-black/10 dark:ring-white/10">Decline</button>
                    </span>
                  </>
                )}
                {voice === "declined" && (
                  <>
                    <span className="text-mist">Stranger declined voice messages.</span>
                    <button onClick={askVoice} className="underline">Ask again</button>
                  </>
                )}
                {voice === "on" && (
                  <>
                    <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                      <Mic size={13} />
                      Voice messages on
                    </span>
                    <button onClick={stopVoice} className="underline">Turn off</button>
                  </>
                )}
              </div>

              <div ref={composerBox} onMouseDown={keepKeyboard}>
                <Composer
                  voiceOn={voice === "on"}
                  onText={(t: string) => {
                    sendText(t, replyTo ?? undefined);
                    setReplyTo(null);
                    refocus();
                  }}
                  onVoice={(blob: Blob, duration: number) => {
                    sendVoice(blob, duration, replyTo ?? undefined);
                    setReplyTo(null);
                  }}
                  onTyping={handleTyping}
                />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}