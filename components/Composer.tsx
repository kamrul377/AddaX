"use client";
import { useEffect, useRef, useState } from "react";
import { Mic, Send, Square, Trash2 } from "lucide-react";
import AudioBubble, { clock } from "./AudioBubble";

type Props = { onText: (t: string) => void; onVoice: (b: Blob, seconds: number) => void; onTyping: (on: boolean) => void; voiceOn: boolean };
type Clip = { blob: Blob; url: string; duration: number };
const TYPES = ["audio/mp4;codecs=mp4a.40.2", "audio/webm;codecs=opus", "audio/mp4", "audio/webm", "audio/ogg;codecs=opus"];

export default function Composer({ onText, onVoice, onTyping, voiceOn }: Props) {
  const lastTyping = useRef(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"idle" | "asking" | "recording" | "ready">("idle");
  const [seconds, setSeconds] = useState(0);
  const [clip, setClip] = useState<Clip | null>(null);
  const [error, setError] = useState("");
  const rec = useRef<MediaRecorder | null>(null);
  const session = useRef(0); // bumping it discards any pending or active recording
  const timers = useRef<number[]>([]);

  const release = () => {
    timers.current.forEach(clearInterval);
    rec.current?.stream.getTracks().forEach((t) => t.stop());
  };
  const stop = () => { if (rec.current?.state === "recording") rec.current.stop(); release(); };
  const reset = () => {
    session.current++;
    stop();
    setClip(null);
    setPhase("idle");
  };
  useEffect(() => { if (!voiceOn) reset(); }, [voiceOn]); // voice turned off: drop any recording
  useEffect(() => () => { if (clip) URL.revokeObjectURL(clip.url); }, [clip]);
  // Leaving the chat unmounts this: free the microphone.
  useEffect(() => () => { session.current++; release(); }, []);

  async function record() {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined")
      return setError("Voice recording needs HTTPS and a current browser.");
    const mine = ++session.current;
    setPhase("asking");
    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (mine !== session.current) return stream.getTracks().forEach((t) => t.stop());
      const mimeType = TYPES.find((t) => MediaRecorder.isTypeSupported(t));
      const r = new MediaRecorder(stream, { mimeType, audioBitsPerSecond: 48_000 });
      const chunks: Blob[] = [];
      const began = Date.now();
      const elapsed = () => Math.min(30, (Date.now() - began) / 1000);
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => {
        if (mine !== session.current) return;
        release();
        const blob = new Blob(chunks, { type: (r.mimeType || mimeType || "audio/webm").split(";")[0] });
        setClip({ blob, url: URL.createObjectURL(blob), duration: Math.max(0.1, elapsed()) });
        setPhase("ready");
      };
      rec.current = r;
      r.start();
      setSeconds(0);
      setPhase("recording");
      timers.current = [
        window.setInterval(() => setSeconds(elapsed()), 200),
        window.setTimeout(stop, 30_000),
      ];
    } catch (e) {
      stream?.getTracks().forEach((t) => t.stop());
      if (mine !== session.current) return;
      setPhase("idle");
      setError((e as Error).name === "NotAllowedError"
        ? "Microphone blocked. Allow it in your browser’s site settings, then try again."
        : "Couldn’t start the microphone. Check that one is connected and free.");
    }
  }

  const submit = () => { if (text.trim()) { onText(text.trim()); setText(""); lastTyping.current = 0; } };
  const sendClip = () => { if (clip) { onVoice(clip.blob, clip.duration); setClip(null); setPhase("idle"); } };

  return (
    <div className="border-t border-white/10 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))]">
      {error && <p role="alert" className="mb-2 text-sm text-amber-300">{error}</p>}
      {phase === "idle" ? (
        <div className="flex items-end gap-2">
          {voiceOn && <button onClick={record} className="btn quiet h-11 w-11 shrink-0 !p-0" aria-label="Record voice message"><Mic size={20} /></button>}
          <textarea
            value={text} rows={1} maxLength={2000} placeholder="Write a message" aria-label="Message"
            onChange={(e) => {
              const value = e.target.value;
              setText(value);
              if (!value) { onTyping(false); lastTyping.current = 0; }
              else if (Date.now() - lastTyping.current > 2000) { onTyping(true); lastTyping.current = Date.now(); }
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); submit(); }
            }}
            className="max-h-32 min-h-11 flex-1 resize-none rounded-3xl bg-panel px-4 py-2.5 text-base [field-sizing:content]"
          />
          <button onClick={submit} disabled={!text.trim()} className="btn primary h-11 w-11 shrink-0 !p-0" aria-label="Send message"><Send size={18} /></button>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3">
          <button onClick={reset} className="btn quiet" aria-label="Cancel recording"><Trash2 size={18} />Cancel</button>
          {phase === "asking" && <span className="text-sm text-mist">Waiting for microphone access</span>}
          {phase === "recording" && (
            <>
              <span role="status" className="flex items-center gap-2 text-sm">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500" />Recording {clock(seconds)} / 0:30
              </span>
              <button onClick={stop} className="btn primary"><Square size={16} />Stop</button>
            </>
          )}
          {phase === "ready" && clip && (
            <>
              <AudioBubble url={clip.url} duration={clip.duration} />
              <button onClick={sendClip} className="btn primary" aria-label="Send voice message"><Send size={18} /></button>
            </>
          )}
        </div>
      )}
    </div>
  );
}