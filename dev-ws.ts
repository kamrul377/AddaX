// Local development only. On Vercel, app/api/ws/route.ts does this job.
import { WebSocketServer } from "ws";
import { handleConnection } from "./server/chat";

new WebSocketServer({ port: 4555, maxPayload: 1_500_000 }).on("connection", (ws) => handleConnection(ws, "local"));
console.log("Chat server: ws://localhost:4555");
