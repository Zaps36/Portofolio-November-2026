/** Has the visitor met the unlock condition of a room? */
export function isUnlockMet(room, inspected) {
  if (!room?.unlock) return false;
  const ids = room.objects.map((o) => o.id);
  if (room.unlock.type === 'count') {
    return ids.filter((id) => inspected.includes(id)).length >= room.unlock.count;
  }
  if (room.unlock.type === 'object') {
    return inspected.includes(room.unlock.objectId);
  }
  return false;
}

/** Progress counter toward a room's unlock condition, e.g. { done: 1, needed: 2 }. */
export function unlockProgress(room, inspected) {
  if (!room?.unlock) return null;
  if (room.unlock.type === 'count') {
    const done = room.objects.filter((o) => inspected.includes(o.id)).length;
    return { done: Math.min(done, room.unlock.count), needed: room.unlock.count };
  }
  return { done: inspected.includes(room.unlock.objectId) ? 1 : 0, needed: 1 };
}

export const pad2 = (n) => String(n).padStart(2, '0');
