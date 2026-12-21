import { clamp } from "../utils/math.js";
import { introActive, journeyProgress, journeyProgressAt } from "./mediaConfig.js";
import { journeyTiming } from "./mediaTimeline.js";
import { phase } from "./chapters.js";
import { detailAt, inspectionDetails, studioDetails } from "./details.js";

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

  return {
    chapter,
    intro,
    introCopyVisible: intro && progress < INTRO_COPY_END,
    detail,
    storyVisible: !moving && !complete,
    controlsVisible: !complete,
    loadingVisible: finaleProgress < .95,
    finaleVisible: finaleProgress > 0,
    finaleInteractive: finaleProgress >= .99,
    finaleComplete: complete,
    finaleProgress,
  };
}

// The finale offset, intro fade and progress line have their own update paths. React only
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
