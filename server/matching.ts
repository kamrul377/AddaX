import { createRoom, getRoom } from "./rooms";

const queue = new Set<string>();
const lastPeer = new Map<string, string>(); // avoids instantly re-pairing after Next

export const dequeue = (id: string) => queue.delete(id);
export const forget = (id: string) => { queue.delete(id); lastPeer.delete(id); };

/**
 * Fully synchronous, so Node's single thread makes it atomic:
 * two simultaneous requests can never claim the same partner.
 */
export function findMatch(id: string) {
  if (getRoom(id) || queue.has(id)) return null;
  for (const other of queue) {
    if (other === id || lastPeer.get(id) === other || lastPeer.get(other) === id) continue;
    queue.delete(other);
    lastPeer.set(id, other);
    lastPeer.set(other, id);
    return createRoom(other, id);
  }
  queue.add(id);
  return null;
}
