type Handler = (data?: any, ack?: () => void) => void;

// `npm run dev` starts the chat server on port 4555; production uses /api/ws.
const defaultUrl = () =>
  process.env.NODE_ENV === "development"
    ? `ws://${location.hostname}:4555`
    : `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/api/ws`;

/** Small WebSocket client with events, acknowledgements and auto-reconnect. */
export function createSocket(url?: string) {
  const handlers = new Map<string, Handler>();
  const waiting = new Map<string, (r: { ok: boolean; error?: string }) => void>();
  let ws: WebSocket | null = null;
  let wanted = false;
  let delay = 500;
  let timer: ReturnType<typeof setTimeout>;
  let ping: ReturnType<typeof setInterval>;
  let count = 0;

  const fire = (e: string, d?: unknown, ack?: () => void) => handlers.get(e)?.(d, ack);
  const raw = (frame: object) => ws?.readyState === 1 && ws.send(JSON.stringify(frame));

  function drop() {
    const old = ws;
    if (!old) return;
    ws = null;
    old.onopen = old.onmessage = old.onclose = null;
    old.close();
    clearInterval(ping);
    waiting.forEach((done) => done({ ok: false, error: "Not sent. Connection lost." }));
    waiting.clear();
  }

  function open() {
    drop();
    let opened = false;
    const next = new WebSocket(url ?? defaultUrl());
    ws = next;
    next.onopen = () => {
      opened = true;
      delay = 500;
      ping = setInterval(() => raw({ e: "ping" }), 25_000);
      fire("connect");
    };
    next.onmessage = (event) => {
      const { e, d, n } = JSON.parse(event.data);
      if (e === "ack") { waiting.get(n)?.(d); waiting.delete(n); }
      else fire(e, d, () => raw({ e: "ack", n }));
    };
    next.onclose = (ev) => {
      drop();
      // Code 4003 = the server removed this user. Don't keep reconnecting.
      if (ev.code === 4003) { wanted = false; fire("banned", ev.reason); return; }
      fire(opened ? "disconnect" : "connect_error");
      if (!wanted) return;
      timer = setTimeout(open, delay);
      delay = Math.min(delay * 2, 5000);
    };
  }

  return {
    get connected() { return ws?.readyState === 1; },
    on: (e: string, h: Handler) => void handlers.set(e, h),
    connect() { wanted = true; clearTimeout(timer); open(); },
    disconnect() { wanted = false; clearTimeout(timer); drop(); },
    /** Drops the current connection and lets the retry logic take over. */
    reset() { if (!wanted) return; drop(); fire("disconnect"); clearTimeout(timer); timer = setTimeout(open, 1000); },
    emit(e: string, d?: unknown): Promise<{ ok: boolean; error?: string }> {
      const n = String(++count);
      return new Promise((resolve) => {
        if (ws?.readyState !== 1) return resolve({ ok: false, error: "Not sent. Check your connection." });
        const timeout = setTimeout(() => { waiting.delete(n); resolve({ ok: false, error: "Timed out." }); }, 15_000);
        waiting.set(n, (r) => { clearTimeout(timeout); resolve(r); });
        raw({ e, d, n });
      });
    },
  };
}
export type ChatSocket = ReturnType<typeof createSocket>;