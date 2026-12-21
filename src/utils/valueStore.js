// A small external store for frequently changing values consumed by one UI
// element. Subscribers are only notified when the value actually changes.
export function createValueStore(initialValue) {
  let value = initialValue;
  const subscribers = new Set();

  return {
    getSnapshot: () => value,
    subscribe(listener) {
      subscribers.add(listener);
      return () => subscribers.delete(listener);
    },
    set(nextValue) {
      if (Object.is(value, nextValue)) return;
      value = nextValue;
      for (const listener of subscribers) listener();
    },
  };
}
