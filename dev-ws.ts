// Local development only. On Vercel, app/api/ws/route.ts does this job.
import { WebSocketServer } from "ws";
import { handleConnection } from "./server/chat";

// Each connection gets its own "IP", so a ban in one window doesn't block your other test windows.
new WebSocketServer({ port: 4555, maxPayload: 1_500_000 }).on("connection", (ws) =>
    handleConnection(ws, "local-" + crypto.randomUUID()),
);
console.log("Chat server: ws://localhost:4555");