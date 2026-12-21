import { clamp } from "../utils/math.js";

export const INTRO_SECONDS = 8;
export const ORBIT_SECONDS = 0;
export const ORBIT_AT = 8;
export const JOURNEY_SECONDS = 40 + ORBIT_SECONDS;
export const TOTAL_SECONDS = INTRO_SECONDS + JOURNEY_SECONDS;
export const INTRO_PORTION = INTRO_SECONDS / TOTAL_SECONDS;

export const MEDIA_FPS = 24;
export const MEDIA_WIDTH = 1280;
export const MEDIA_HEIGHT = 720;
export const MOBILE_FRAME_HEIGHT_RATIO = .60;
export const FRAME_COUNT = TOTAL_SECONDS * MEDIA_FPS;
export const FRAMES_PER_SHEET = 4;

export const mediaAssets = Object.freeze({
  poster: INTRO_SECONDS ? "./images/intro-poster.webp?v=2" : "./images/arrival.webp",
  desktopVideo: "./video/journey-scroll.mp4?v=2",
  compactVideo: "./video/journey-scroll-mobile.mp4?v=1",
  frameDirectory: "./frames-scroll/",
  frameVersion: 2,
});

export const mediaProgressAt = seconds => clamp(seconds / TOTAL_SECONDS);
const normalizedJourneyProgress = value => Math.round(clamp(value) * 1e9) / 1e9;
export const journeyProgressAt = seconds => normalizedJourneyProgress(seconds / JOURNEY_SECONDS);
export const introActive = progress => INTRO_SECONDS > 0 && progress < INTRO_PORTION;
export const journeyProgress = progress => INTRO_SECONDS
  ? normalizedJourneyProgress((progress * TOTAL_SECONDS - INTRO_SECONDS) / JOURNEY_SECONDS)
  : progress;
export const withIntro = progress => progress === 0 ? 0 :
  (INTRO_SECONDS + progress * JOURNEY_SECONDS) / TOTAL_SECONDS;
export const frameAt = seconds => clamp(Math.round(seconds * MEDIA_FPS), 0, FRAME_COUNT - 1);
