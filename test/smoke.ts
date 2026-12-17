// Runs the real client and chat logic over a local WebSocket server: npm test
import assert from "node:assert/strict";
import { WebSocketServer } from "ws";
import { createSocket, type ChatSocket } from "../lib/socket";
import { handleConnection } from "../server/chat";

const server = new WebSocketServer({ port: 4555 });
server.on("connection", (ws) => handleConnection(ws, "test"));

const connect = () => new Promise<ChatSocket>((done) => {
  const s = createSocket("ws://localhost:4555");
  s.on("connect", () => done(s));
  s.connect();
});
const next = (s: ChatSocket, e: string) => new Promise<any>((done) => s.on(e, (d, ack) => { ack?.(); done(d); }));

const [a, b, c] = await Promise.all([connect(), connect(), connect()]);
let matched = Promise.all([next(a, "matched"), next(b, "matched")]);
await a.emit("find");
await b.emit("find");
await matched;

let got = next(b, "text");
assert.equal((await a.emit("text", { id: "message-0001", text: " hi " })).ok, true);
assert.equal((await got).text, "hi");
assert.equal((await c.emit("text", { id: "message-0002", text: "intruder" })).ok, false);

const bytes = Buffer.alloc(500); bytes.write("1a45dfa3", 0, "hex");
const voice = { id: "voice-00001", data: bytes.toString("base64"), mime: "audio/webm", duration: 3 };
got = next(b, "voice");
assert.equal((await a.emit("voice", voice)).ok, true);
assert.equal((await got).data, voice.data);
assert.equal((await a.emit("voice", { ...voice, id: "voice-00002", duration: 31 })).ok, false);

const left = next(b, "partner_left");
matched = Promise.all([next(a, "matched"), next(c, "matched")]);
await c.emit("find");
await a.emit("find"); // Next
await Promise.all([left, matched]);
const gone = next(c, "partner_left");
a.disconnect();
await gone;
b.disconnect(); c.disconnect(); server.close();
console.log("All checks passed");
process.exit(0);
