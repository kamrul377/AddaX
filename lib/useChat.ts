"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { createSocket, type ChatSocket } from "./socket";
import type { Message, ReplyRef, Status } from "./types";

// crypto.randomUUID needs HTTPS; getRandomValues also works when testing over a LAN.
const newId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");

const toBase64 = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

// The sender's "mine" is the opposite from the receiver's point of view.
const flip = (r?: ReplyRef): ReplyRef | undefined => (r ? { ...r, mine: !r.mine } : undefined);

export type VoiceState = "off" | "asking" | "incoming" | "on" | "declined";

export function useChat() {
  const socketRef = useRef<ChatSocket | null>(null);
  const statusRef = useRef<Status>("idle");
  const resume = useRef(false); // search again after reconnecting
  const [status, setStatusState] = useState<Status>("idle");
  const [messages, setMessages] = useState<Message[]>([]);
  const messagesRef = useRef<Message[]>([]);
  messagesRef.current = messages;
  const [notice, setNotice] = useState("");
  const [typing, setTyping] = useState(false);
  const [online, setOnline] = useState(0);
  const [voice, setVoice] = useState<VoiceState>("off");
  const typingTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const reported = useRef(new Set<string>()); // messages already marked as seen

  const setStatus = (s: Status) => {
    statusRef.current = s;
    setStatusState(s);
  };

  const clear = useCallback(() => {
    setMessages((list) => {
      list.forEach((m) => m.kind === "voice" && URL.revokeObjectURL(m.url));
      return [];
    });
  }, []);

  const find = useCallback(() => {
    const socket = socketRef.current;
    void socket?.emit("find").then((r) => {
      if (!r.ok && socket.connected) {
        setNotice(r.error ?? "Search failed.");
        setStatus("error");
      }
    });
  }, []);

  useEffect(() => {
    const socket = createSocket();
    socketRef.current = socket;

    socket.on("connect", () => {
      if (statusRef.current === "idle") return;
      if (resume.current) {
        setStatus("searching");
        find();
      } else {
        setStatus("left");
      }
    });

    socket.on("disconnect", () => {
      if (statusRef.current === "idle") return;
      resume.current = statusRef.current === "searching" || resume.current;
      setStatus("reconnecting");
    });

    socket.on("connect_error", () => {
      if (statusRef.current === "idle") return;
      setNotice("Can’t reach the chat server.");
      setStatus("error");
    });

    // The server removed this user for breaking the rules (it won't reconnect by itself)
    socket.on("banned", (reason: string) => {
      setNotice(reason || "You were removed from the chat.");
      if (statusRef.current !== "idle") setStatus("error"); // on the landing page, show it when they press Start
    });

    // Live count of connected users (shown on Landing and in Chat)
    socket.on("online", (count: number) => {
      if (typeof count === "number") setOnline(count);
    });

    socket.on("matched", () => {
      if (statusRef.current !== "searching") return;
      resume.current = false;
      clear();
      setTyping(false);
      reported.current.clear();
      setStatus("connected");
    });

    socket.on("partner_left", () => {
      if (statusRef.current === "connected") setStatus("left");
    });

    // Voice permission changes. "mine" = I'm the one who asked / answered.
    socket.on("voice_state", (s: { state: string; mine: boolean }) =>
      setVoice(
        s.state === "requested" ? (s.mine ? "asking" : "incoming")
          : s.state === "declined" ? (s.mine ? "off" : "declined")
            : s.state === "on" ? "on"
              : "off",
      ),
    );

    socket.on("typing", (on) => {
      clearTimeout(typingTimer.current);
      setTyping(on);
      if (on) typingTimer.current = setTimeout(() => setTyping(false), 3000);
    });

    socket.on("seen", (id) => {
      setMessages((l) => l.map((x) => (x.id === id && x.mine ? { ...x, seen: true } : x)));
    });

    // The stranger reacted to a message
    socket.on("react", (d: { id: string; emoji: string | null }) => {
      if (!d || typeof d.id !== "string") return;
      setMessages((l) =>
        l.map((x) => (x.id === d.id ? { ...x, reactions: { ...x.reactions, theirs: d.emoji ?? undefined } } : x)),
      );
    });

    socket.on("text", (m, ack) => {
      ack?.();
      setTyping(false);
      if (statusRef.current === "connected") {
        setMessages((l) => [
          ...l,
          { id: m.id, at: m.at, mine: false, kind: "text", text: m.text, replyTo: flip(m.replyTo) },
        ]);
      }
    });

    socket.on("voice", (m, ack) => {
      ack?.();
      if (statusRef.current !== "connected") return;
      const blob = new Blob([Uint8Array.from(atob(m.data), (c) => c.charCodeAt(0))], { type: m.mime });
      setMessages((l) => [
        ...l,
        {
          id: m.id,
          at: m.at,
          mine: false,
          kind: "voice",
          blob,
          url: URL.createObjectURL(blob),
          duration: m.duration,
          replyTo: flip(m.replyTo),
        },
      ]);
    });

    // Connect as soon as the page loads, so the landing page gets the live online count.
    if (!socket.connected) socket.connect();

    // Keep-alive. The server closes connections that stay silent for 90s.
    const heartbeat = setInterval(() => {
      if (socket.connected) void socket.emit("ping").catch(() => { });
    }, 30_000);

    const offline = () => socket.reset();
    window.addEventListener("offline", offline);

    return () => {
      clearInterval(heartbeat);
      window.removeEventListener("offline", offline);
      socket.disconnect();
    };
  }, [clear, find]);

  // Voice is always off again when the conversation ends or changes.
  useEffect(() => {
    if (status !== "connected") setVoice("off");
  }, [status]);

  // Report "seen" only while this tab is actually on screen.
  useEffect(() => {
    const report = () => {
      if (document.visibilityState !== "visible" || statusRef.current !== "connected") return;
      for (const m of messages) {
        if (m.mine || reported.current.has(m.id)) continue;
        reported.current.add(m.id);
        void socketRef.current?.emit("seen", m.id);
      }
    };
    report();
    document.addEventListener("visibilitychange", report);
    return () => document.removeEventListener("visibilitychange", report);
  }, [messages]);

  const start = useCallback(() => {
    const socket = socketRef.current;
    if (!socket) return;
    clear();
    setNotice("");
    resume.current = true;
    setStatus("searching");
    if (socket.connected) find();
    else {
      socket.disconnect();
      socket.connect(); // "connect" handler runs find
    }
  }, [clear, find]);

  const exit = useCallback(() => {
    resume.current = false;
    setStatus("idle");
    setTyping(false);
    clear();
    socketRef.current?.emit("leave");
    // Socket stays connected, so the landing page keeps receiving the live online count.
  }, [clear]);

  const deliver = useCallback(async (m: Message) => {
    const update = (patch: Partial<Message>) =>
      setMessages((l) => l.map((x) => (x.id === m.id ? ({ ...x, ...patch } as Message) : x)));

    const socket = socketRef.current;
    update({ delivery: "sending", error: undefined });

    try {
      if (!socket?.connected) throw new Error();
      const payload =
        m.kind === "text"
          ? { id: m.id, text: m.text, replyTo: m.replyTo }
          : { id: m.id, data: await toBase64(m.blob), mime: m.blob.type, duration: m.duration, replyTo: m.replyTo };
      const r = await socket.emit(m.kind, payload);
      update(r.ok ? { delivery: "delivered" } : { delivery: "failed", error: r.error });
    } catch {
      update({ delivery: "failed", error: "Not sent. Check your connection." });
    }
  }, []);

  const push = (m: Message) => {
    setMessages((l) => [...l, m]);
    void deliver(m);
  };

  const sendText = (text: string, replyTo?: ReplyRef) =>
    push({ id: newId(), mine: true, at: Date.now(), kind: "text", text, replyTo });

  const sendVoice = (blob: Blob, duration: number, replyTo?: ReplyRef) =>
    push({ id: newId(), mine: true, at: Date.now(), kind: "voice", blob, url: URL.createObjectURL(blob), duration, replyTo });

  const sendTyping = (on: boolean) => void socketRef.current?.emit("typing", on);

  // Voice permission: ask, answer (true = accept), or turn it off again.
  const askVoice = () => void socketRef.current?.emit("voice_request");
  const answerVoice = (accept: boolean) => void socketRef.current?.emit("voice_answer", accept);
  const stopVoice = () => void socketRef.current?.emit("voice_stop");

  // React to a message. Passing the same emoji again (or null) removes the reaction.
  const react = useCallback((id: string, emoji: string | null) => {
    const prev = messagesRef.current.find((x) => x.id === id)?.reactions?.mine;
    const next = emoji === prev ? undefined : emoji ?? undefined;
    const set = (v?: string) =>
      setMessages((l) => l.map((x) => (x.id === id ? { ...x, reactions: { ...x.reactions, mine: v } } : x)));

    set(next);
    void socketRef.current
      ?.emit("react", { id, emoji: next ?? null })
      .then((r) => !r.ok && set(prev))
      .catch(() => set(prev));
  }, []);

  return {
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
    retry: deliver,
  };
}