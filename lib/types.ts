export type Status = "idle" | "searching" | "connected" | "left" | "reconnecting" | "error";
export type Delivery = "sending" | "delivered" | "failed";

export type Message = { id: string; mine: boolean; at: number; delivery?: Delivery; error?: string } & (
  | { kind: "text"; text: string }
  | { kind: "voice"; url: string; blob: Blob; duration: number }
);
