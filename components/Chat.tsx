"use client";
import { useEffect, useRef } from "react";
import { LogOut, SkipForward } from "lucide-react";
import type { useChat } from "@/lib/useChat";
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

export default function Chat({
  status,
  messages,
  notice,
  typing,
  sendTyping,
  start,
  exit,
  sendText,
  sendVoice,
  retry,
}: ReturnType<typeof useChat>) {
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [messages, status, typing]);

  const [label, dot] = LABEL[status];
  const talking = status === "connected" || status === "left" || messages.length > 0;

  return (
    <main className="mx-auto flex h-dvh max-w-2xl flex-col pt-[env(safe-area-inset-top)]">
      <header className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-2">
        <div className="min-w-0">
          <h1 className="font-semibold">AddaX</h1>
          <p role="status" className="flex items-center gap-2 text-xs text-mist">
            <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
            {label}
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
            <p>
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

        {status === "connected" && !messages.length && (
          <p className="m-auto text-mist">You’re connected. Say hello.</p>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex max-w-[85%] flex-col ${m.mine ? "items-end self-end" : "items-start self-start"}`}
          >
            <div
              className={`rounded-2xl px-4 py-2.5 ${
                m.mine ? "rounded-br-sm bg-violet" : "rounded-bl-sm bg-panel"
              }`}
            >
              {m.kind === "text" ? (
                <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{m.text}</p>
              ) : (
                <AudioBubble url={m.url} duration={m.duration} />
              )}
            </div>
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
        ))}

        {status === "left" && (
          <p className="self-center rounded-full bg-panel px-4 py-2 text-sm">
            Stranger disconnected. Press Next to meet someone new.
          </p>
        )}

        {talking && status === "error" && (
          <p className="self-center text-sm text-red-300">{notice}</p>
        )}

        {status === "connected" && typing && (
          <p className="animate-pulse self-start text-sm text-mist">Stranger is typing…</p>
        )}

        <div ref={end} />
      </section>

      {status === "connected" && (
        <Composer onText={sendText} onVoice={sendVoice} onTyping={sendTyping} />
      )}
    </main>
  );
}

export type Status = "idle" | "searching" | "connected" | "left" | "reconnecting" | "error";
export type Delivery = "sending" | "delivered" | "failed";

export type Message = {
  id: string;
  mine: boolean;
  at: number;
  delivery?: Delivery;
  seen?: boolean;
  error?: string;
} & (
  | { kind: "text"; text: string }
  | { kind: "voice"; url: string; blob: Blob; duration: number }
);