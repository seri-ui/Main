import {
  ORBIT_SECONDS, JOURNEY_SECONDS, TOTAL_SECONDS, journeyProgressAt,
} from "./mediaConfig.js";
import { clamp } from "../utils/math.js";

const orbit = ORBIT_SECONDS;

// All markers are source-video seconds after the eight-second prologue.
// Chapter titles begin as their environment becomes visible, before the detail shots.
// Scene and detail positions are derived from these times, so the same
// distance of scrolling advances the same duration throughout the film.
export const journeyTiming = Object.freeze({
  arrivalStart: 0,
  inspectionStart: 6,
  inspectionDetails: Object.freeze(orbit ? [
    8.04, 8 + orbit * .28, 8 + orbit * .52, 8 + orbit * .94,
  ] : [
    8.12, 9.15, 10.42, 11.82,
  ]),
  inspectionTransition: 12 + orbit,
  studioStart: 14.5 + orbit,
  studioReady: 16 + orbit,
  studioDetails: Object.freeze([16.1, 16.92, 17.65, 18.23, 19.03].map(time => time + orbit)),
  shippingStart: 22 + orbit,
  departureStart: 32 + orbit,
  finaleStart: 35.6 + orbit,
  end: JOURNEY_SECONDS,
});

export const mediaTimeline = [
  journeyTiming.arrivalStart,
  journeyTiming.inspectionStart,
  ...journeyTiming.inspectionDetails,
  journeyTiming.inspectionTransition,
  journeyTiming.studioStart,
  journeyTiming.studioReady,
  ...journeyTiming.studioDetails,
  journeyTiming.shippingStart,
  journeyTiming.departureStart,
  journeyTiming.finaleStart,
  journeyTiming.end,
].map(seconds => [journeyProgressAt(seconds), seconds]);

export function progressToSeconds(progress) {
  return clamp(progress) * TOTAL_SECONDS;
}
