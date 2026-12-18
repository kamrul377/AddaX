"use client";
import { useEffect, useRef, useState } from "react";
import { createSocket, type ChatSocket } from "@/lib/socket";

type Counts = { visits: number; chats: number; texts: number; voices: number; voiceOn: number; blocked: number; bans: number };
type Snap = { startedAt: number; timeZone: string; online: number; total: Counts; days: (Counts & { date: string; uniqueVisitors: number })[] };

const COLUMNS: [string, string][] = [
    ["visits", "Visits"], ["uniqueVisitors", "Unique"], ["chats", "Chats started"], ["texts", "Text msgs"],
    ["voices", "Voice msgs"], ["voiceOn", "Voice enabled"], ["blocked", "Blocked"], ["bans", "Removed"],
];

export default function Admin() {
    const [key, setKey] = useState("");
    const [snap, setSnap] = useState<Snap | null>(null);
    const [error, setError] = useState("");
    const socket = useRef<ChatSocket | null>(null);
    const active = useRef(""); // the key in use; only kept in memory

    useEffect(() => {
        const s = createSocket();
        socket.current = s;
        s.on("stats", (d) => setSnap(d));
        s.connect();
        const refresh = setInterval(() => { if (active.current && s.connected) void s.emit("stats", active.current); }, 10_000);
        return () => { clearInterval(refresh); s.disconnect(); };
    }, []);

    async function load() {
        setError("");
        const r = await socket.current?.emit("stats", key);
        if (r?.ok) active.current = key;
        else setError(r?.error ?? "Couldn’t reach the server.");
    }

    const today = snap?.days[0];
    const card = (label: string, value: number | string) => (
        <div className="rounded-2xl border border-white/10 bg-panel p-4">
            <p className="text-xs text-mist">{label}</p>
            <p className="mt-1 text-2xl font-bold tabular-nums">{value}</p>
        </div>
    );

    return (
        <main className="mx-auto max-w-3xl space-y-6 p-4">
            <h1 className="text-xl font-bold">Stats</h1>
            {!snap ? (
                <form onSubmit={(e) => { e.preventDefault(); void load(); }} className="flex gap-2">
                    <input type="password" value={key} onChange={(e) => setKey(e.target.value)} placeholder="Stats key" aria-label="Stats key" className="min-h-11 flex-1 rounded-full bg-panel px-4" />
                    <button className="btn primary">Show</button>
                </form>
            ) : (
                <>
                    <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {card("Online now", snap.online)}
                        {card("Chats today", today?.chats ?? 0)}
                        {card("Messages today", (today?.texts ?? 0) + (today?.voices ?? 0))}
                        {card("Unique visitors today", today?.uniqueVisitors ?? 0)}
                    </section>
                    <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {card("Messages in total", snap.total.texts + snap.total.voices)}
                        {card("Chats in total", snap.total.chats)}
                        {card("Visits in total", snap.total.visits)}
                        {card("Blocked in total", snap.total.blocked)}
                    </section>
                    <div className="overflow-x-auto rounded-2xl border border-white/10">
                        <table className="w-full text-left text-sm tabular-nums">
                            <thead className="text-mist">
                                <tr><th className="p-3">Date</th>{COLUMNS.map(([, label]) => <th key={label} className="p-3">{label}</th>)}</tr>
                            </thead>
                            <tbody>
                                {snap.days.map((d) => (
                                    <tr key={d.date} className="border-t border-white/10">
                                        <td className="p-3">{d.date}</td>
                                        {COLUMNS.map(([field]) => <td key={field} className="p-3">{(d as Record<string, number | string>)[field]}</td>)}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-xs text-mist">
                        Counts since {new Date(snap.startedAt).toLocaleString()} ({snap.timeZone} days). They reset when the server restarts. Refreshes every 10 seconds.
                    </p>
                </>
            )}
            {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
        </main>
    );
}