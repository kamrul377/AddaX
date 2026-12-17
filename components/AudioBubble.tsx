"use client";
import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export const clock = (s: number) => `0:${String(Math.floor(s)).padStart(2, "0")}`;

export default function AudioBubble({ url, duration }: { url: string; duration: number }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [broken, setBroken] = useState(false);

  const toggle = () => {
    const a = audio.current!;
    if (playing) a.pause();
    else {
      document.querySelectorAll("audio").forEach((x) => x.pause());
      a.play().catch(() => setBroken(true));
    }
  };

  if (broken) return <p className="text-sm">This browser can’t play this voice message.</p>;
  return (
    <div className="flex w-52 items-center gap-3">
      <button onClick={toggle} aria-label={playing ? "Pause voice message" : "Play voice message"} className="rounded-full bg-white/20 p-2.5">
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
      <div className="h-1 flex-1 overflow-hidden rounded bg-white/25">
        <div className="h-full bg-white" style={{ width: `${Math.min(100, (time / duration) * 100)}%` }} />
      </div>
      <span className="text-xs tabular-nums">{clock(playing ? Math.min(time, 30) : duration)}</span>
      <audio
        ref={audio} src={url} preload="metadata"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onEnded={() => setTime(0)} onError={() => setBroken(true)}
        onTimeUpdate={(e) => {
          const a = e.currentTarget;
          setTime(a.currentTime);
          if (a.currentTime >= 30) { a.pause(); a.currentTime = 0; } // enforce the limit on playback too
        }}
      />
    </div>
  );
}
