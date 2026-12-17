"use client";
import { useEffect, useRef, useState } from "react";
import { LogOut, Reply, SkipForward, Smile, X } from "lucide-react";
import type { useChat } from "@/lib/useChat";
import type { Message, ReplyRef } from "@/lib/types";
import AudioBubble from "./AudioBubble";
import Composer from "./Composer";
import Orbs from "./Orbs";

const LABEL = {
  idle: ["", ""],
  searching: ["Finding stranger", "bg-blue animate-pulse"],
  connected: ["Connected", "bg-emerald-400"],
  left: ["Stranger disconnected", "bg-mist"],
  reconnecting: ["Reconnecting", "bg-amber-400 animate-pulse"],
  error: ["Connection error", "bg-red-500"],
};

// Tap one to send it straight away
const QUICK_REPLIES = ["Hi 👋", "Hello!", "What's up?", "Kemon acho?", "Tumi ki korcho?", "Where are you from?"];

// Must match the list on the server (server/chat.ts)
const REACTIONS = ["❤️", "😂", "👍", "😮", "😢", "🔥"];

const previewOf = (m: Message) => (m.kind === "text" ? m.text.slice(0, 80) : "🎤 Voice message");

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
  const [picker, setPicker] = useState<string | null>(null); // message whose emoji picker is open
  const [replyTo, setReplyTo] = useState<ReplyRef | null>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [messages, status, typing, replyTo]);

  // Drop reply / open picker when the conversation changes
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
    el?.classList.add("ring-2", "ring-white/40");
    setTimeout(() => el?.classList.remove("ring-2", "ring-white/40"), 1200);
  };

  return (
    <main className="mx-auto flex h-dvh max-w-2xl flex-col pt-[env(safe-area-inset-top)]">
      <header className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-2">
        <div className="min-w-0">
          <h1 className="font-semibold">AddaX</h1>
          <p role="status" className="flex items-center gap-2 text-xs text-mist">
            <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
            {label}
            {status !== "idle" && online > 0 && <span className="text-emerald-400">· {online} online</span>}
          </p>
        </div>
        <div className="flex gap-2">
          {/* Disabled while searching, so repeated clicks do nothing */}
          <button
            onClick={start}
            disabled={status === "searching" || status === "reconnecting"}
            className="btn primary !py-2"
          >
            <SkipForward size={16} />
            Next
          </button>
          <button onClick={exit} className="btn quiet !py-2">
            <LogOut size={16} />
            Exit
          </button>
        </div>
      </header>

      <section aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
        {!talking && (
          <div className="m-auto flex flex-col items-center gap-6 text-center">
            <Orbs searching={status === "searching" || status === "reconnecting"} />
            <div className="flex flex-col gap-1">
              <p>
                {status === "error"
                  ? notice
                  : status === "reconnecting"
                  ? "Reconnecting…"
                  : "Finding someone for you..."}
              </p>
              {status === "searching" && online > 0 && (
                <p className="text-sm text-mist">{online} people online now</p>
              )}
            </div>
            <button onClick={status === "error" ? start : exit} className="btn quiet">
              {status === "error" ? "Try again" : "Cancel"}
            </button>
          </div>
        )}

        {/* Default quick messages, hidden after you send your first message */}
        {status === "connected" && !messages.length && (
          <div className="m-auto flex flex-col items-center gap-4 text-center">
            <p className="text-mist">You’re connected. Say hello.</p>
            <div className="flex flex-wrap justify-center gap-2">
              {QUICK_REPLIES.map((q) => (
                <button
                  key={q}
                  onClick={() => sendText(q)}
                  className="rounded-full border border-white/15 bg-panel px-4 py-2 text-sm transition hover:border-white/30 active:scale-95"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* If the stranger spoke first, keep the chips available until you reply */}
        {status === "connected" && messages.length > 0 && !iSentSomething && (
          <div className="flex flex-wrap justify-center gap-2">
            {QUICK_REPLIES.slice(0, 4).map((q) => (
              <button
                key={q}
                onClick={() => sendText(q)}
                className="rounded-full border border-white/15 bg-panel px-3 py-1.5 text-xs transition hover:border-white/30 active:scale-95"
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
              {/* Bubble + action icons side by side */}
              <div className={`flex items-center gap-1.5 ${m.mine ? "flex-row-reverse" : ""}`}>
                <div
                  id={`msg-${m.id}`}
                  className={`relative min-w-0 rounded-2xl px-4 py-2.5 transition ${
                    m.mine ? "rounded-br-sm bg-violet" : "rounded-bl-sm bg-panel"
                  } ${hasReaction ? "mb-3" : ""}`}
                >
                  {/* Quoted message */}
                  {m.replyTo && (
                    <button
                      onClick={() => jumpTo(m.replyTo!.id)}
                      className="mb-2 block w-full rounded-lg border-l-2 border-white/60 bg-black/20 px-2 py-1 text-left text-xs"
                    >
                      <span className="block font-semibold opacity-80">{m.replyTo.mine ? "You" : "Stranger"}</span>
                      <span className="line-clamp-2 opacity-80 [overflow-wrap:anywhere]">{m.replyTo.preview}</span>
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

                {/* Always-visible action icons */}
                {showActions && (
                  <div className="flex shrink-0 items-center gap-0.5 self-center text-mist">
                    <button
                      onClick={() => startReply(m)}
                      aria-label="Reply"
                      title="Reply"
                      className="rounded-full p-1.5 transition hover:bg-white/10 hover:text-white active:scale-90"
                    >
                      <Reply size={16} />
                    </button>
                    <button
                      onClick={() => setPicker(picker === m.id ? null : m.id)}
                      aria-label="React"
                      title="React"
                      className="rounded-full p-1.5 transition hover:bg-white/10 hover:text-white active:scale-90"
                    >
                      <Smile size={16} />
                    </button>
                  </div>
                )}
              </div>

              {/* Emoji picker */}
              {picker === m.id && (
                <div className="mt-1 flex items-center gap-1 rounded-full border border-white/10 bg-panel px-2 py-1">
                  {REACTIONS.map((e) => (
                    <button
                      key={e}
                      onClick={() => {
                        react(m.id, e);
                        setPicker(null);
                      }}
                      className={`rounded-full px-1 text-lg transition active:scale-90 ${
                        mineReaction === e ? "bg-white/15" : ""
                      }`}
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
          <p className="self-center rounded-full bg-panel px-4 py-2 text-sm">
            Stranger disconnected. Press Next to meet someone new.
          </p>
        )}

        {talking && status === "error" && <p className="self-center text-sm text-red-300">{notice}</p>}

        {status === "connected" && typing && (
          <p className="animate-pulse self-start text-sm text-mist">Stranger is typing…</p>
        )}

        <div ref={end} />
      </section>

      {status === "connected" && (
        <>
          {/* "Replying to" bar, sits right above the composer */}
          {replyTo && (
            <div className="mx-3 mb-1 flex items-center gap-2 rounded-xl border-l-2 border-violet bg-panel px-3 py-2 text-xs">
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

          <Composer
            onText={(t: string) => {
              sendText(t, replyTo ?? undefined);
              setReplyTo(null);
            }}
            onVoice={(blob: Blob, duration: number) => {
              sendVoice(blob, duration, replyTo ?? undefined);
              setReplyTo(null);
            }}
            onTyping={sendTyping}
          />
        </>
      )}
    </main>
  );
}