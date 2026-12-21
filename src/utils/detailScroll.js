

import { inspectionDetails, studioDetails } from "../data/details.js";
import { TOTAL_SECONDS, withIntro } from "../data/mediaConfig.js";
import { clamp } from "./math.js";
export { smootherStep as easeInOut } from "./math.js";

export const DETAIL_ZONES = [inspectionDetails, studioDetails].map(items => ({
  start: withIntro(items[0].start),
  end: withIntro(items.at(-1).end),
  stops: items.map(item => withIntro((item.start + item.end) / 2)),
}));

const EPSILON = 0.0018;
const EDGE = 0.0025;

export function detailStepTarget(current, projected, direction, zones = DETAIL_ZONES) {
  if (direction > 0) {
    for (const zone of zones) {
      if (!(current < zone.end) || (current < zone.start && projected < zone.start)) continue;
      return zone.stops.find(stop => stop > current + EPSILON)
        ?? Math.min(1, zone.end + EDGE);
    }
  } else {
    for (let index = zones.length - 1; index >= 0; index--) {
      const zone = zones[index];
      if (!(current > zone.start) || (current >= zone.end && projected > zone.end)) continue;
      for (let stopIndex = zone.stops.length - 1; stopIndex >= 0; stopIndex--) {
        if (zone.stops[stopIndex] < current - EPSILON) return zone.stops[stopIndex];
      }
      return Math.max(0, zone.start - EDGE);
    }
  }
  return null;
}

// The detail animation follows the amount of source footage being traversed.
// Keep a bound on very long wheel gestures and very short close-up steps.
export function detailStepDuration(current, target) {
  return clamp(Math.round(Math.abs(target - current) * TOTAL_SECONDS * 1000), 650, 1150);
}
