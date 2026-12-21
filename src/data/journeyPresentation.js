import { clamp, smoothStep } from "../utils/math.js";
import { introActive, journeyProgress, journeyProgressAt } from "./mediaConfig.js";
import { journeyTiming } from "./mediaTimeline.js";
import { phase } from "./chapters.js";
import { cameraTracks, detailAt, inspectionDetails, studioDetails } from "./details.js";

export const INTRO_COPY_END = .024;

const FINALE_START = journeyProgressAt(journeyTiming.finaleStart);
const inspectionEnd = inspectionDetails.at(-1).end;
const studioEnd = studioDetails.at(-1).end;

export function getJourneyPresentation(progress) {
  const current = journeyProgress(progress);
  const chapter = phase(current);
  const intro = introActive(progress);
  const detail = intro ? null : detailAt(current);
  const finaleProgress = clamp((current - FINALE_START) / (1 - FINALE_START));
  const complete = finaleProgress >= 1;
  const moving = intro ||
    (chapter === 1 && current >= inspectionEnd) ||
    (chapter === 2 && current >= studioEnd);
  let storyOpacity = moving || complete ? 0 : 1;
  if (detail) {
    const local = (current - detail.start) / (detail.end - detail.start);
    storyOpacity = smoothStep(Math.min(local, 1 - local) / .38);
  } else if (chapter === 1 || chapter === 2) {
    const approach = cameraTracks[chapter - 1].start;
    const first = chapter === 1 ? inspectionDetails[0].start : studioDetails[0].start;
    if (current >= approach && current < first) {
      storyOpacity = 1 - smoothStep((current - approach) / (first - approach));
    }
  }

  return {
    chapter,
    intro,
    introCopyVisible: intro && progress < INTRO_COPY_END,
    detail,
    storyOpacity,
    storyVisible: !moving && !complete,
    controlsVisible: !complete,
    loadingVisible: finaleProgress < .95,
    finaleVisible: finaleProgress > 0,
    finaleInteractive: finaleProgress >= .99,
    finaleComplete: complete,
    finaleProgress,
  };
}

// The finale offset, copy fades and progress line have their own update paths. React only
// needs a new scene when the visible content or interaction state changes.
export function sameJourneyScene(previous, next) {
  return previous.chapter === next.chapter &&
    previous.intro === next.intro &&
    previous.introCopyVisible === next.introCopyVisible &&
    previous.detail === next.detail &&
    previous.storyVisible === next.storyVisible &&
    previous.controlsVisible === next.controlsVisible &&
    previous.loadingVisible === next.loadingVisible &&
    previous.finaleVisible === next.finaleVisible &&
    previous.finaleInteractive === next.finaleInteractive &&
    previous.finaleComplete === next.finaleComplete;
}
