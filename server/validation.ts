export const MAX_TEXT = 2000;
export const MAX_AUDIO_BYTES = 1_000_000;
export const MAX_SECONDS = 30;

const isId = (v: unknown): v is string => typeof v === "string" && /^[\w-]{8,64}$/.test(v);
const obj = (v: unknown) => (v && typeof v === "object" ? (v as Record<string, unknown>) : null);

export function parseText(p: unknown) {
  const o = obj(p);
  if (!o || !isId(o.id) || typeof o.text !== "string") return null;
  const text = o.text.trim();
  return text && text.length <= MAX_TEXT ? { id: o.id, text } : null;
}

/** Checks the file signature so arbitrary data can't pose as audio. */
function matchesMime(b: Buffer, mime: string) {
  if (mime === "audio/webm") return b.subarray(0, 4).toString("hex") === "1a45dfa3";
  if (mime === "audio/mp4") return b.subarray(4, 8).toString() === "ftyp";
  if (mime === "audio/ogg") return b.subarray(0, 4).toString() === "OggS";
  return false;
}

export function parseVoice(p: unknown) {
  const o = obj(p);
  if (!o || !isId(o.id) || !Buffer.isBuffer(o.data) || typeof o.mime !== "string") return null;
  const { data, duration } = o;
  if (data.length < 100 || data.length > MAX_AUDIO_BYTES) return null;
  if (typeof duration !== "number" || !(duration > 0 && duration <= MAX_SECONDS)) return null;
  const mime = o.mime.split(";")[0].trim().toLowerCase();
  return matchesMime(data, mime) ? { id: o.id, data, mime, duration } : null;
}
