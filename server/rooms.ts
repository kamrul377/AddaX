// import { randomUUID } from "node:crypto";

// export interface Room {
//   id: string;
//   members: [string, string];
//   seen: Set<string>; // message ids only (blocks duplicates); content is never kept
// }

// const rooms = new Map<string, Room>();
// const roomOf = new Map<string, string>(); // socket id -> room id

// export const getRoom = (socketId: string) => rooms.get(roomOf.get(socketId) ?? "");
// export const peerOf = (socketId: string) => getRoom(socketId)?.members.find((m) => m !== socketId);
// export const roomCount = () => rooms.size;

// export function createRoom(a: string, b: string) {
//   const room: Room = { id: randomUUID(), members: [a, b], seen: new Set() };
//   rooms.set(room.id, room);
//   roomOf.set(a, room.id);
//   roomOf.set(b, room.id);
//   return room;
// }

// /** Deletes the caller's room and returns the other member, if any. */
// export function destroyRoom(socketId: string) {
//   const room = getRoom(socketId);
//   if (!room) return undefined;
//   const peer = peerOf(socketId);
//   room.members.forEach((m) => roomOf.delete(m));
//   room.seen.clear();
//   rooms.delete(room.id);
//   return peer;
// }



import { randomUUID } from "node:crypto";

export interface Room {
  id: string;
  members: [string, string];
  voice: "off" | "requested" | "on"; // voice messages need both people to agree
  voiceBy?: string; // who asked
  seen: Set<string>; // message ids only (blocks duplicates); content is never kept
}

const rooms = new Map<string, Room>();
const roomOf = new Map<string, string>(); // socket id -> room id

export const getRoom = (socketId: string) => rooms.get(roomOf.get(socketId) ?? "");
export const peerOf = (socketId: string) => getRoom(socketId)?.members.find((m) => m !== socketId);
export const roomCount = () => rooms.size;

export function createRoom(a: string, b: string) {
  const room: Room = { id: randomUUID(), members: [a, b], voice: "off", seen: new Set() };
  rooms.set(room.id, room);
  roomOf.set(a, room.id);
  roomOf.set(b, room.id);
  return room;
}

/** Deletes the caller's room and returns the other member, if any. */
export function destroyRoom(socketId: string) {
  const room = getRoom(socketId);
  if (!room) return undefined;
  const peer = peerOf(socketId);
  room.members.forEach((m) => roomOf.delete(m));
  room.seen.clear();
  rooms.delete(room.id);
  return peer;
}