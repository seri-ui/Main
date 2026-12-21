import { DETAIL_ZONES, detailStepDuration } from "./detailScroll.js";
import { progressToSeconds } from "../data/mediaTimeline.js";
import { clamp, lerp, smoothStep } from "./math.js";

export const DETAIL_HOLD_MS = 3000;

const sourceDuration = (from, to) => (progressToSeconds(to) - progressToSeconds(from)) * 1000;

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
      add(to, Math.max(160, sourceDuration(cursor, to)), "travel");
    }
  };

  const move = (to, type = "detail") => {
    if (to <= cursor) return;
    const ms = type === "detail" ? detailStepDuration(cursor, to) : sourceDuration(cursor, to) * 1.25;
    add(to, ms, type);
  };

  for (const zone of zones) {
    const approach = zone.approach ?? zone.start;
    const release = zone.release ?? zone.end;
    if (cursor >= release) continue;
    const entering = cursor < approach;
    travel(approach);
    let first = true;
    for (const stop of zone.stops) {
      if (stop < cursor - .0018) continue;
      if (stop > cursor + .0018) move(stop, first && entering ? "approach" : "detail");
      add(cursor, DETAIL_HOLD_MS, "hold");
      first = false;
    }
    move(release, "release");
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
  if (segment.type === "travel") return lerp(segment.from, segment.to, t);
  let eased = smoothStep(t);
  // Match the normal playback velocity on entry and exit, and come to rest
  // only at the actual close-up stops.
  const slope = (segment.end - segment.start) / sourceDuration(segment.from, segment.to);
  if (segment.type === "approach") eased += slope * t * (1 - t) ** 2;
  if (segment.type === "release") eased -= slope * t ** 2 * (1 - t);
  return lerp(segment.from, segment.to, eased);
}
