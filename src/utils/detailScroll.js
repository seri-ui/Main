

import { inspectionDetails, studioDetails } from "../data/details.js";
import { withIntro } from "../data/mediaConfig.js";

export const DETAIL_ZONES = [inspectionDetails, studioDetails].map(items => ({
  start: withIntro(items[0].start),
  end: withIntro(items.at(-1).end),
  stops: items.map(item => withIntro((item.start + item.end) / 2)),
}));

const EPSILON = 0.0018;
const EDGE = 0.0025;

export function detailStepTarget(current, projected, direction, zones = DETAIL_ZONES) {
  const ordered = direction > 0 ? zones : [...zones].reverse();

  for (const zone of ordered) {
    if (direction > 0) {
      if (current >= zone.end) continue;
      if (current < zone.start && projected < zone.start) continue;
      if (current < zone.start || current < zone.end) {
        return zone.stops.find(stop => stop > current + EPSILON)
          ?? Math.min(1, zone.end + EDGE);
      }
    } else {
      if (current <= zone.start) continue;
      if (current >= zone.end && projected > zone.end) continue;
      if (current > zone.start) {
        return [...zone.stops].reverse().find(stop => stop < current - EPSILON)
          ?? Math.max(0, zone.start - EDGE);
      }
    }
  }
  return null;
}

export function easeInOut(t) {

  const x = Math.min(1, Math.max(0, t));
  return x * x * x * (x * (x * 6 - 15) + 10);
}
