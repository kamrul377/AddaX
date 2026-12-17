export type Status =
  | "idle"
  | "searching"
  | "connected"
  | "left"
  | "reconnecting"
  | "error";

export type Delivery = "sending" | "delivered" | "failed";

export type BaseMessage = {
  id: string;
  mine: boolean;
  at: number;
  delivery?: Delivery;
  seen?: boolean;
  error?: string;
};

export type TextMessage = BaseMessage & {
  kind: "text";
  text: string;
};

export type VoiceMessage = BaseMessage & {
  kind: "voice";
  url: string;
  blob: Blob;
  duration: number;
};

export type Message = TextMessage | VoiceMessage;