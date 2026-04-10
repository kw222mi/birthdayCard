// En superenkel “event bus” så alla booths kan trigga confetti utan prop-drilling.
const listeners = new Set();

export function emitConfetti(amount = 140) {
  for (const fn of listeners) fn(amount);
}

export function useConfettiEmitter() {
  return { blast: emitConfetti };
}

export function subscribeConfetti(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
