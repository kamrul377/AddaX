import { dequeue, findMatch, forget } from "./matching";
import { limiter } from "./rateLimit";
import { destroyRoom, getRoom, peerOf } from "./rooms";
import { parseText, parseVoice } from "./validation";

export interface Conn {
  send(data: string): void;
  close(code?: number, reason?: string): void;
  on(event: string, cb: (data?: any) => void): void;
}

// Held in this function instance's memory only.
const clients = new Map<string, Conn>();
const perIp = new Map<string, number>();
const pending = new Map<string, (ok: boolean) => void>(); // delivery receipts

// Allowed reactions (anything else is rejected)
const REACTIONS = ["❤️", "😂", "👍", "😮", "😢", "🔥"];

const push = (id: string, e: string, d?: unknown, n?: string) => clients.get(id)?.send(JSON.stringify({ e, d, n }));

function broadcastOnline() {
  const msg = JSON.stringify({ e: "online", d: clients.size });
  clients.forEach((c) => c.send(msg));
}

function endChat(id: string) {
  const peer = destroyRoom(id);
  if (peer) push(peer, "partner_left");
}

const parsers = {
  text: parseText,
  voice(p: any) {
    if (typeof p?.data !== "string") return null;
    const ok = parseVoice({ ...p, data: Buffer.from(p.data, "base64") });
    return ok && { ...ok, data: p.data as string };
  },
};

export function handleConnection(ws: Conn, ip: string) {
  if ((perIp.get(ip) ?? 0) >= 20) return ws.close(1013, "Too many connections.");
  perIp.set(ip, (perIp.get(ip) ?? 0) + 1);
  const id = crypto.randomUUID();
  clients.set(id, ws);
  broadcastOnline();
  const limits = {
    find: limiter(10, 20_000),
    text: limiter(10, 5_000),
    voice: limiter(5, 30_000),
    react: limiter(30, 10_000), // NEW
    any: limiter(150, 10_000),
  };
  let seenAt = Date.now();
  const watchdog = setInterval(() => Date.now() - seenAt > 90_000 && ws.close(), 30_000);

  ws.on("message", (raw) => {
    seenAt = Date.now();
    const text = String(raw);
    if (text.length > 1_400_000 || !limits.any()) return;
    let m: any;
    try { m = JSON.parse(text); } catch { return; }
    if (!m || typeof m.e !== "string") return;
    const n = typeof m.n === "string" ? m.n.slice(0, 64) : "";
    const reply = (ok: boolean, error?: string) => push(id, "ack", { ok, error }, n);

    if (m.e === "ack") return pending.get(`${id}:${n}`)?.(true);
    if (m.e === "ping") return reply(true); // keep-alive, resets the watchdog
    if (m.e === "leave") { dequeue(id); endChat(id); return; }
    if (m.e === "typing" || m.e === "seen") {
      const peer = peerOf(id);
      // "seen" is forwarded only for a message that was sent in this room.
      if (peer && (m.e === "typing" || getRoom(id)?.seen.has(m.d))) push(peer, m.e, m.e === "typing" ? m.d === true : m.d);
      return reply(true);
    }

    // NEW: emoji reaction. d = { id: messageId, emoji: string | null } (null removes it)
    if (m.e === "react") {
      if (!limits.react()) return reply(false, "Slow down a little.");
      const peer = peerOf(id);
      const mid = m.d?.id;
      const emoji = m.d?.emoji;
      if (!peer || typeof mid !== "string" || !getRoom(id)?.seen.has(mid)) return reply(false, "Can't react to this message.");
      if (emoji !== null && !REACTIONS.includes(emoji)) return reply(false, "Invalid reaction.");
      push(peer, "react", { id: mid, emoji });
      return reply(true);
    }

    if (m.e === "find") {
      if (!limits.find()) return reply(false, "Too many searches. Wait a few seconds.");
      endChat(id); // "find" is also "Next"
      reply(true);
      findMatch(id)?.members.forEach((member) => push(member, "matched"));
      return;
    }
    if (m.e !== "text" && m.e !== "voice") return;
    const kind: "text" | "voice" = m.e;
    if (!limits[kind]()) return reply(false, "Slow down a little.");

    // NEW: take replyTo out first, so the existing validators see exactly what they saw before
    const { replyTo: rt, ...body } = m.d && typeof m.d === "object" ? m.d : ({} as any);
    const msg = parsers[kind](body);
    if (!msg) return reply(false, "Message rejected.");
    // The recipient comes from server state; clients never name a room.
    const room = getRoom(id);
    const peer = peerOf(id);
    if (!room || !peer) return reply(false, "You are not connected to anyone.");
    if (room.seen.has(msg.id)) return reply(false, "Duplicate message.");

    // NEW: a reply may only point at a message from this room
    const replyTo =
      rt && typeof rt.id === "string" && typeof rt.preview === "string" && room.seen.has(rt.id)
        ? { id: rt.id.slice(0, 64), preview: rt.preview.slice(0, 80), mine: rt.mine === true }
        : undefined;

    room.seen.add(msg.id);
    const key = `${peer}:${msg.id}`;
    const settle = (ok: boolean) => {
      clearTimeout(timer);
      pending.delete(key);
      if (!ok) room.seen.delete(msg.id);
      reply(ok, ok ? undefined : "Delivery timed out.");
    };
    const timer = setTimeout(() => settle(false), 10_000);
    pending.set(key, settle);
    push(peer, kind, { ...msg, replyTo, at: Date.now() }, msg.id);
  });

  ws.on("close", () => {
    clearInterval(watchdog);
    forget(id);
    endChat(id);
    clients.delete(id);
    broadcastOnline();
    const left = (perIp.get(ip) ?? 1) - 1;
    if (left > 0) perIp.set(ip, left);
    else perIp.delete(ip);
  });
  ws.on("error", () => ws.close());
}