// Counts only. No message text, no audio, no IP addresses are kept.
// Everything lives in this process's memory and resets when the server restarts.
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

const salt = randomBytes(16).toString("hex"); // new on every restart, so hashes can't be matched later
const TZ = process.env.STATS_TZ || "Asia/Dhaka";

const FIELDS = ["visits", "chats", "texts", "voices", "voiceOn", "blocked", "bans"] as const;
type Field = (typeof FIELDS)[number];
type Counts = Record<Field, number>;
type Day = Counts & { visitors: Set<string> };

const empty = (): Counts => Object.fromEntries(FIELDS.map((f) => [f, 0])) as Counts;
const days = new Map<string, Day>();
const total = empty();
const startedAt = Date.now();

function today() {
    const key = new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date()); // YYYY-MM-DD
    let day = days.get(key);
    if (!day) {
        day = { ...empty(), visitors: new Set() };
        days.set(key, day);
        while (days.size > 30) days.delete(days.keys().next().value!); // keep the last 30 days
    }
    return day;
}

export const stats = {
    /** A new connection. The IP is hashed only to count unique visitors per day. */
    visit(ip: string) {
        const day = today();
        day.visits++;
        total.visits++;
        day.visitors.add(createHash("sha256").update(salt + ip).digest("hex").slice(0, 16));
    },
    add(field: Exclude<Field, "visits">) {
        today()[field]++;
        total[field]++;
    },
};

export function snapshot(online: number) {
    const rows = [...days.entries()].reverse().map(([date, { visitors, ...counts }]) => ({ date, uniqueVisitors: visitors.size, ...counts }));
    return { startedAt, timeZone: TZ, online, total, days: rows };
}

export function keyOk(given: unknown) {
    const want = process.env.STATS_KEY;
    if (!want || typeof given !== "string") return false; // no STATS_KEY set = stats are off
    const a = Buffer.from(given);
    const b = Buffer.from(want);
    return a.length === b.length && timingSafeEqual(a, b);
}