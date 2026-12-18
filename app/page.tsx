// "use client";
// import Chat from "@/components/Chat";
// import Landing from "@/components/Landing";
// import { useChat } from "@/lib/useChat";

// export default function Home() {
//   const chat = useChat();
//   return chat.status === "idle" ? (
//     <Landing onStart={chat.start} online={chat.online} />
//   ) : (
//     <Chat {...chat} />
//   );
// }






"use client";

import Chat from "@/components/Chat";
import Landing from "@/components/Landing";
import { useChat } from "@/lib/useChat";

export default function Home() {
  const chat = useChat();

  return (
    <>
      {chat.status === "idle" ? (
        <>
          <Landing onStart={chat.start} online={chat.online} />

          <section
            className="mx-auto w-full max-w-4xl px-6 py-12"
            aria-label="About AddaX"
          >
            <h1 className="text-2xl font-bold">
              CTG Strangers - Meet New People on AddaX
            </h1>

            <p className="mt-4 leading-7">
              Looking for CTG Strangers? AddaX is an anonymous
              chat platform where you can meet new people and
              enjoy one-to-one text and voice conversations.
              Start a conversation without creating an account.
            </p>

            <h2 className="mt-8 text-xl font-semibold">
              Anonymous Chat in Chittagong
            </h2>

            <p className="mt-3 leading-7">
              Connect with new people through random
              conversations. AddaX provides a simple way to
              enjoy anonymous text and voice messaging.
            </p>

            <h2 className="mt-8 text-xl font-semibold">
              Meet New People with CTG Strangers
            </h2>

            <p className="mt-3 leading-7">
              Discover new conversations, share your thoughts,
              and enjoy chatting with strangers through AddaX.
            </p>
          </section>
        </>
      ) : (
        <Chat {...chat} />
      )}
    </>
  );
}
