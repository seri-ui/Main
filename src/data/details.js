import { clamp, lerp, smoothStep, smootherStep } from "../utils/math.js";
import { journeyProgressAt } from "./mediaConfig.js";
import { journeyTiming } from "./mediaTimeline.js";

const [inspectionStart, inspectionSecond, inspectionThird, inspectionEnd] =
  journeyTiming.inspectionDetails.map(journeyProgressAt);
const [studioStart, studioSecond, studioThird, studioFourth, studioEnd] =
  journeyTiming.studioDetails.map(journeyProgressAt);
const transitionStart = journeyProgressAt(journeyTiming.inspectionTransition);
const transitionEnd = journeyProgressAt(journeyTiming.studioReady);

// Focus coordinates refer to the actual vehicle features in the 16:9 source
// frame. The camera follows them rather than repeatedly zooming back to wide.
export const inspectionDetails = [
  {
    start: inspectionStart,
    end: inspectionSecond,
    title: "자체 진단 기준",
    desc: "해외 바이어 중심의 진단평가",
    part: "front",
    side: "left",
    top: 48,
    focus: { x: 0.52, y: 0.635 },
    zoom: 1.67,
  },
  {
    start: inspectionSecond,
    end: inspectionThird,
    title: "자체 전문인력",
    desc: "자동차 정비 자격 및 실무 경험",
    part: "side",
    side: "right",
    top: 51,
    focus: { x: 0.73, y: 0.67 },
    zoom: 1.72,
  },
  {
    start: inspectionThird,
    end: inspectionEnd,
    title: "자체 개발 시스템",
    desc: "IT 기반 체계적 진단",
    part: "body",
    side: "left",
    top: 45,
    focus: { x: 0.625, y: 0.51 },
    zoom: 1.66,
  },
];

export const studioDetails = [
  {
    start: studioStart,
    end: studioSecond,
    title: "자체 스튜디오 보유",
    desc: "전용 촬영 공간에서 차량의 모든 면을 기록합니다.",
    part: "front",
    side: "right",
    top: 47,
    focus: { x: 0.63, y: 0.58 },
    zoom: 1.66,
  },
  {
    start: studioSecond,
    end: studioThird,
    title: "직접 촬영",
    desc: "전조등, 그릴 등 차량의 주요 부위를 직접 촬영합니다.",
    part: "side",
    side: "left",
    top: 51,
    focus: { x: 0.445, y: 0.565 },
    zoom: 1.73,
  },
  {
    start: studioThird,
    end: studioFourth,
    title: "차량 정보 기록",
    desc: "휠과 외관의 세부 상태까지 정확하게 기록합니다.",
    part: "roofline",
    side: "right",
    top: 45,
    focus: { x: 0.42, y: 0.69 },
    zoom: 1.70,
  },
  {
    start: studioFourth,
    end: studioEnd,
    title: "신속한 업로드",
    desc: "촬영한 차량 정보를 해외 바이어에게 신속하게 제공합니다.",
    part: "rear",
    side: "left",
    top: 49,
    focus: { x: 0.79, y: 0.57 },
    zoom: 1.67,
  },
];

const groups = [inspectionDetails, studioDetails];
const details = groups.flat();
const wide = { zoom: 1, x: 65, y: 50, dx: 0, dy: 0 };
const midpoint = (detail) => (detail.start + detail.end) / 2;

function shotFor(detail) {
  return {
    p: midpoint(detail),
    zoom: detail.zoom,
    focusX: detail.focus.x,
    focusY: detail.focus.y,
    screenX: detail.side === "left" ? 0.61 : 0.51,
    screenY: detail.part === "roofline" ? 0.58 : 0.54,
    blend: 1,
  };
}

// Approach and release extend outside the text stops, following the original
// footage as it arrives and leaves instead of snapping at copy boundaries.
const trackRanges = [
  {
    start: journeyProgressAt(journeyTiming.inspectionStart + 1.1),
    end: transitionStart,
  },
  {
    start: journeyProgressAt(journeyTiming.studioStart + 0.5),
    end: journeyProgressAt(journeyTiming.studioDetails.at(-1) + 0.8),
  },
];

export const cameraTracks = groups.map((group, index) => {
  const shots = group.map(shotFor);
  const { start, end } = trackRanges[index];
  return {
    start,
    end,
    keys: [
      { ...shots[0], p: start, zoom: 1, blend: 0 },
      ...shots,
      { ...shots.at(-1), p: end, zoom: 1, blend: 0 },
    ],
  };
});

export function detailAt(p) {
  return details.find((detail) => p >= detail.start && p < detail.end) || null;
}

function wideCameraAt(p, mobile) {
  if (mobile && p >= transitionStart && p < transitionEnd) {
    const t = (p - transitionStart) / (transitionEnd - transitionStart);
    const amount = smootherStep(Math.min(t / 0.25, (1 - t) / 0.25));
    return { ...wide, x: 65 - 27 * amount };
  }
  return wide;
}

export function cameraAt(p, mobile = false, now = 0, detail = detailAt(p)) {
  const base = wideCameraAt(p, mobile);
  const track = cameraTracks.find((item) => p >= item.start && p < item.end);
  if (!track) return base;

  const { keys } = track;
  const index = keys.findIndex((key) => key.p >= p);
  const a = keys[Math.max(0, index - 1)];
  const b = keys[Math.max(0, index)];
  // The scroll animation already accelerates and decelerates. Keep movement
  // between settled shots nearly linear and ease the approach and release.
  const localProgress = a.p === b.p ? 0 : clamp((p - a.p) / (b.p - a.p));
  const eased = smoothStep(localProgress);
  const t = a.blend === 1 && b.blend === 1 ? lerp(localProgress, eased, .25) : eased;
  const zoom = lerp(a.zoom, b.zoom, t);

  // A restrained drift is only present near a settled detail. While the car
  // is being followed, movement comes entirely from the scroll-linked track.
  const local = detail ? (p - detail.start) / (detail.end - detail.start) : 0;
  const hold = detail ? smootherStep(1 - Math.abs(local - 0.5) * 2) : 0;
  const phase = now / 1000;
  const drift = hold * (mobile ? 0.68 : 1);

  return {
    ...base,
    zoom:
      1 +
      (zoom - 1) * (mobile ? 0.36 : 1) +
      Math.sin(phase * 0.28) * 0.006 * drift,
    focus: {
      x: lerp(a.focusX, b.focusX, t),
      y: lerp(a.focusY, b.focusY, t),
      screenX: mobile ? 0.52 : lerp(a.screenX, b.screenX, t),
      screenY: mobile ? 0.53 : lerp(a.screenY, b.screenY, t),
      blend: clamp(lerp(a.blend, b.blend, t)),
    },
    dx: Math.sin(phase * 0.46) * 0.24 * drift,
    dy: Math.sin(phase * 0.31 + 0.65) * 0.16 * drift,
  };
}
