export type Status =
  | "idle"
  | "searching"
  | "connected"
  | "left"
  | "reconnecting"
  | "error";

export type Delivery = "sending" | "delivered" | "failed";

// NEW: points at the message being replied to
export type ReplyRef = {
  id: string;
  preview: string;
  mine: boolean; // true = the replied-to message was written by the sender of this reply
};

// NEW: emoji reactions on a message
export type Reactions = {
  mine?: string; // my reaction
  theirs?: string; // stranger's reaction
};

export type BaseMessage = {
  id: string;
  mine: boolean;
  at: number;
  delivery?: Delivery;
  seen?: boolean;
  error?: string;
  replyTo?: ReplyRef; // NEW
  reactions?: Reactions; // NEW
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