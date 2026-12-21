import { DETAIL_ZONES, easeInOut } from "./detailScroll.js";
import { progressToSeconds } from "./cinema.js";

const clamp = value => Math.max(0, Math.min(1, value));
export const DETAIL_HOLD_MS = 3800;
export const DETAIL_MOVE_MS = 2100;

function progressAtSeconds(seconds, from, to) {
  let low = from;
  let high = to;
  for (let i = 0; i < 22; i++) {
    const middle = (low + high) / 2;
    if (progressToSeconds(middle) < seconds) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

export function createPlaybackPlan(from = 0, zones = DETAIL_ZONES) {
  const segments = [];
  let cursor = clamp(from);
  let duration = 0;

  const add = (to, ms, type) => {
    segments.push({ from: cursor, to, start: duration, end: duration + ms, type });
    cursor = to;
    duration += ms;
  };

  const travel = to => {
    if (to > cursor) {
      add(to, Math.max(160, (progressToSeconds(to) - progressToSeconds(cursor)) * 1000), "travel");
    }
  };

  const move = (to, ms = DETAIL_MOVE_MS) => {
    if (to > cursor) add(to, ms, "detail");
  };

  for (const zone of zones) {
    if (cursor >= zone.end) continue;
    travel(zone.start);
    for (const stop of zone.stops) {
      if (stop < cursor - .0018) continue;
      move(stop);
      add(cursor, DETAIL_HOLD_MS, "hold");
    }
    move(zone.end, 1700);
  }

  travel(1);

  return { segments, duration, from: clamp(from) };
}

export function playbackProgress(plan, elapsed) {
  const ms = Math.max(0, elapsed);
  if (ms >= plan.duration) return 1;
  const segment = plan.segments.find(item => ms < item.end);
  if (!segment) return plan.from;
  if (segment.type === "hold") return segment.from;
  const t = clamp((ms - segment.start) / (segment.end - segment.start));
  if (t === 0) return segment.from;
  if (segment.type === "detail") {
    return segment.from + (segment.to - segment.from) * easeInOut(t);
  }
  const a = progressToSeconds(segment.from);
  const b = progressToSeconds(segment.to);
  return progressAtSeconds(a + (b - a) * t, segment.from, segment.to);
}
