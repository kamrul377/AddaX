import { upgradeWebSocket } from "@vercel/functions";
import { handleConnection } from "@/server/chat";

export const maxDuration = 300; // seconds; a socket closes at this limit

export async function GET(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) return new Response("Forbidden", { status: 403 });
  const ip = request.headers.get("x-real-ip") ?? "unknown";
  return upgradeWebSocket((ws) => handleConnection(ws, ip));
}
