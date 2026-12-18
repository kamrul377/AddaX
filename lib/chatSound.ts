let ctx: AudioContext | null = null;
const lastPlayed: Record<string, number> = {};

function getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === "suspended") {
        ctx.resume().catch(() => { });
    }
    return ctx;
}

function playTone(
    key: string,
    cooldownMs: number,
    fn: (ac: AudioContext, now: number) => void
) {
    const nowMs = Date.now();
    if (nowMs - (lastPlayed[key] ?? 0) < cooldownMs) return;
    lastPlayed[key] = nowMs;

    const ac = getContext();
    if (!ac) return;
    fn(ac, ac.currentTime);
}

export const chatSound = {
    // Subtle Messenger-like typing tick
    typing() {
        playTone("typing", 90, (ac, t) => {
            const osc = ac.createOscillator();
            const gain = ac.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(520, t);
            osc.frequency.exponentialRampToValueAtTime(260, t + 0.035);

            gain.gain.setValueAtTime(0.001, t);
            gain.gain.linearRampToValueAtTime(0.03, t + 0.006);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);

            osc.connect(gain).connect(ac.destination);
            osc.start(t);
            osc.stop(t + 0.045);
        });
    },

    // Crisp short pop when replying
    reply() {
        playTone("reply", 120, (ac, t) => {
            const osc = ac.createOscillator();
            const gain = ac.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(420, t);
            osc.frequency.exponentialRampToValueAtTime(680, t + 0.08);

            gain.gain.setValueAtTime(0.001, t);
            gain.gain.linearRampToValueAtTime(0.06, t + 0.012);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);

            osc.connect(gain).connect(ac.destination);
            osc.start(t);
            osc.stop(t + 0.1);
        });
    },

    // Soft two-note chime for incoming message
    incoming() {
        playTone("incoming", 250, (ac, t) => {
            const notes = [660, 880];
            notes.forEach((freq, i) => {
                const start = t + i * 0.075;
                const osc = ac.createOscillator();
                const gain = ac.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(freq, start);

                gain.gain.setValueAtTime(0.001, start);
                gain.gain.linearRampToValueAtTime(0.065, start + 0.015);
                gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);

                osc.connect(gain).connect(ac.destination);
                osc.start(start);
                osc.stop(start + 0.19);
            });
        });
    },
};