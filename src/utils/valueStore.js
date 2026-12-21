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
