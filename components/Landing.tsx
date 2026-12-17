import { ShieldCheck } from "lucide-react";
import Orbs from "./Orbs";

const STEPS = ["Press start. There’s no account or name to give.", "Get paired with one random person.", "Send text or 30-second voice messages. Press Next any time."];

export default function Landing({ onStart }: { onStart: () => void }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col gap-12 px-6 py-8">
      <p className="flex items-center gap-2 text-lg font-bold"><Orbs size="h-6 w-6" />StrangerTalk</p>
      <div className="my-auto">
        <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">Talk to Someone New.</h1>
        <p className="mt-5 text-lg text-mist">Meet strangers. Share thoughts. Stay anonymous.</p>
        <button onClick={onStart} className="btn primary mt-8 w-full !py-4 text-lg sm:w-auto sm:!px-10">Start Random Chat</button>
        <p className="mt-4 flex gap-2 text-sm text-mist">
          <ShieldCheck size={18} className="shrink-0" />No chat history is saved. Your network still sees connection data such as your IP address, so don’t share personal details.
        </p>
      </div>
      <section>
        <h2 className="mb-3 font-semibold">How it works</h2>
        <ol className="list-decimal space-y-2 pl-5 text-mist">{STEPS.map((s) => <li key={s}>{s}</li>)}</ol>
      </section>
    </main>
  );
}
