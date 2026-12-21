import { useEffect, useState } from "react";

const MINUTE_MS = 60_000;

export function useMinuteClock() {
  const [minute, setMinute] = useState(() => Math.floor(Date.now() / MINUTE_MS));

  useEffect(() => {
    let timer;
    const update = () => {
      clearTimeout(timer);
      if (document.hidden) return;
      const now = Date.now();
      setMinute(Math.floor(now / MINUTE_MS));
      // Update exactly when the displayed minute changes.
      timer = setTimeout(update, MINUTE_MS - now % MINUTE_MS);
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return new Date(minute * MINUTE_MS);
}
