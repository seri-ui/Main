import {
  INTRO_SECONDS, INTRO_PORTION, ORBIT_SECONDS, TOTAL_SECONDS,
  introActive, journeyProgress,
} from "./mediaConfig.js";
import { clamp, lerp } from "../utils/math.js";

const orbit = ORBIT_SECONDS;

// Time markers are relative to the start of the vehicle journey.
const inspectionTimeline = orbit ? [
  [.20, 8],
  [.214, 8.04],
  [.269, 8 + orbit * .28],
  [.324, 8 + orbit * .52],
  [.365, 8 + orbit * .94],
  [.38, 8 + orbit],
  [.405, 12 + orbit],
] : [
  [.20, 8],
  [.214, 8.12],
  [.269, 9.15],
  [.324, 10.42],
  [.365, 11.82],
  [.38, 11.9],
  [.405, 12],
];

export const mediaTimeline = [
  [0, 0],
  ...inspectionTimeline,
  [.46, 16 + orbit],
  [.47, 16.1 + orbit],
  [.515, 16.92 + orbit],
  [.560, 17.65 + orbit],
  [.605, 18.23 + orbit],
  [.65, 19.03 + orbit],
  [.72, 24 + orbit],
  [.89, 32 + orbit],
  [1, 40 + orbit],
];

export function progressToSeconds(progress) {
  if (introActive(progress)) return INTRO_SECONDS * clamp(progress / INTRO_PORTION);

  const position = clamp(journeyProgress(progress));
  for (let index = 1; index < mediaTimeline.length; index++) {
    const [endProgress, endTime] = mediaTimeline[index];
    const [startProgress, startTime] = mediaTimeline[index - 1];
    if (position <= endProgress) {
      const fraction = (position - startProgress) / (endProgress - startProgress);
      return INTRO_SECONDS + lerp(startTime, endTime, fraction);
    }
  }
  return TOTAL_SECONDS;
}
