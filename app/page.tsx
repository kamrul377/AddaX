"use client";
import Chat from "@/components/Chat";
import Landing from "@/components/Landing";
import { useChat } from "@/lib/useChat";

export default function Home() {
  const chat = useChat();
  return chat.status === "idle" ? (
    <Landing onStart={chat.start} online={chat.online} />
  ) : (
    <Chat {...chat} />
  );
}