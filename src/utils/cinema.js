import {
  INTRO_PORTION,
  MEDIA_FPS as FPS,
  introActive,
  journeyProgress,
  mediaAssets,
} from "../data/mediaConfig.js";
import { cameraAt, detailAt } from "../data/details.js";
import { progressToSeconds } from "../data/mediaTimeline.js";
import { clamp } from "./math.js";
import {
  breakpoints,
  headerHeights,
  reducedMotionQuery,
} from "../styles/breakpoints.js";
import { createFrameRenderer } from "./frameRenderer.js";
import { frameCamera } from "./cameraFraming.js";

export { progressToSeconds } from "../data/mediaTimeline.js";

export function createCinema(
  { canvas, video, film },
  onStatus = () => {},
  wake = () => {},
) {
  let p = 0,
    last = 0,
    disposed = false;
  let missingAt = 0,
    status = "",
    needsFrame = true,
    frameDelay = 0,
    ended = false;
  let videoStarted = false,
    usingFrames = false;
  let presentedTime = NaN;
  let videoFrameCallback = 0;
  const reduced = matchMedia(reducedMotionQuery).matches;
  const mode = new URLSearchParams(location.search).get("mode");
  const mobileMedia =
    matchMedia("(pointer: coarse)").matches ||
    innerWidth <= breakpoints.compactMedia;
  const connection = navigator.connection;
  const constrainedConnection =
    connection?.saveData ||
    ["slow-2g", "2g", "3g"].includes(connection?.effectiveType) ||
    (connection?.downlink > 0 &&
      connection.downlink < 4 &&
      connection.rtt >= 150);
  // Prefer the native pixel frame path when decode hardware is not confirmed.
  // The smaller MP4 remains useful on constrained connections.
  let forceFrames =
    mode === "frames" || (mode !== "video" && !constrainedConnection);
  const transformOnly = CSS.supports("width", "1cqw");
  const sequence = createFrameRenderer(canvas, wake);
  const styleValues = new Map();
  const viewport = film.parentElement;
  let viewportWidth = viewport?.clientWidth || innerWidth;
  let viewportHeight = viewport?.clientHeight || innerHeight;

  function resize() {
    viewportWidth = viewport?.clientWidth || innerWidth;
    viewportHeight = viewport?.clientHeight || innerHeight;
  }

  function setStyle(name, value) {
    if (!film || styleValues.get(name) === value) return;
    styleValues.set(name, value);
    film.style.setProperty(name, value);
  }

  function setVisible(element, visible) {
    const value = String(visible);
    if (element.dataset.visible !== value) element.dataset.visible = value;
  }

  function notify(value) {
    if (status === value) return;
    status = value;
    onStatus(value);
  }

  function loadVideo() {
    if (forceFrames || video.hasAttribute("src")) return;
    presentedTime = NaN;
    video.preload = "metadata";
    video.src =
      mobileMedia || constrainedConnection
        ? mediaAssets.compactVideo
        : mediaAssets.desktopVideo;
    video.load();
    if (
      !videoFrameCallback &&
      typeof video.requestVideoFrameCallback === "function"
    ) {
      videoFrameCallback = video.requestVideoFrameCallback(observeVideoFrame);
    }
  }

  function unloadVideo() {
    if (!video.hasAttribute("src")) return;
    setVisible(video, false);
    video.pause();
    video.removeAttribute("src");
    video.load();
    presentedTime = NaN;
  }

  function seek(target) {
    const time = Math.min(
      video.duration - 1 / FPS,
      Math.round(target * FPS) / FPS,
    );
    if (!video.seeking && Math.abs(video.currentTime - time) >= 1 / (FPS * 2)) {
      try {
        video.currentTime = time;
      } catch {}
    }
  }

  function observeVideoFrame(now, metadata) {
    if (disposed) return;
    presentedTime = metadata.mediaTime;
    wake();
    videoFrameCallback = video.requestVideoFrameCallback(observeVideoFrame);
  }

  const mediaEvents = [
    "loadedmetadata",
    "loadeddata",
    "seeked",
    "canplay",
    "error",
  ];
  for (const event of mediaEvents) video.addEventListener(event, wake);
  loadVideo();

  if (
    forceFrames &&
    !mobileMedia &&
    mode !== "frames" &&
    !constrainedConnection &&
    navigator.mediaCapabilities?.decodingInfo
  ) {
    navigator.mediaCapabilities
      .decodingInfo({
        type: "file",
        video: {
          contentType: 'video/mp4; codecs="avc1.640028"',
          width: 1920,
          height: 1080,
          bitrate: 8500000,
          framerate: FPS,
        },
      })
      .then((capability) => {
        if (
          disposed ||
          ended ||
          p !== 0 ||
          videoStarted ||
          !capability.supported ||
          !capability.smooth ||
          !capability.powerEfficient
        )
          return;
        forceFrames = false;
        sequence.clear();
        loadVideo();
        wake();
      })
      .catch(() => {});
  }

  function update(raw, now, immediate = false) {
    const dt =
      last && needsFrame ? Math.min(0.065, (now - last) / 1000) : 0.016;
    last = now;
    p = reduced || immediate ? raw : p + (raw - p) * (1 - Math.exp(-dt * 7.2));
    if (Math.abs(p - raw) < 0.0001) p = raw;
    if (disposed) return p;
    needsFrame = p !== raw;
    frameDelay = 0;

    if (p === 1) {
      if (!ended) {
        ended = true;
        sequence.clear();
        unloadVideo();
        videoStarted = false;
        usingFrames = false;
        missingAt = 0;
        notify("");
      }
      return p;
    }
    if (ended) {
      ended = false;
      loadVideo();
    }

    const mobile = innerWidth <= breakpoints.mobile;
    const inIntro = introActive(p);
    const current = journeyProgress(p);
    const detail = !inIntro && detailAt(current);
    const q = inIntro ? clamp((p / INTRO_PORTION - 0.75) / 0.25) : 1;
    const blend = q * q * (3 - 2 * q);
    const camera = inIntro
      ? { zoom: 1, x: 50 + 15 * blend, y: 50 }
      : reduced
        ? { zoom: 1, x: 65, y: 50 }
        : cameraAt(current, mobile, now, detail || null);
    needsFrame ||= Boolean(detail && !reduced);
    const framing = frameCamera(camera, viewportWidth, viewportHeight, mobile);
    const driftX = camera.focus ? 0 : camera.dx || 0;
    const driftY = camera.focus ? 0 : camera.dy || 0;

    setStyle(
      "--intro-top",
      Math.round(
        (innerWidth <= breakpoints.compactHeader
          ? headerHeights.compact
          : headerHeights.wide) *
          (1 - blend),
      ) + "px",
    );
    setStyle("--shot-zoom", camera.zoom.toFixed(4));
    if (transformOnly) {
      setStyle("--shot-x-ratio", (framing.x / 100).toFixed(5));
      setStyle("--shot-y-ratio", (framing.y / 100).toFixed(5));
      setStyle("--shot-dx-ratio", (driftX / 100).toFixed(5));
      setStyle("--shot-dy-ratio", (driftY / 100).toFixed(5));
    } else {
      setStyle("--shot-x", framing.x.toFixed(3) + "%");
      setStyle("--shot-y", framing.y.toFixed(3) + "%");
      setStyle("--shot-dx", driftX.toFixed(3) + "%");
      setStyle("--shot-dy", driftY.toFixed(3) + "%");
    }

    const seconds = progressToSeconds(p);
    if (!forceFrames && raw > 0 && !videoStarted) {
      videoStarted = true;
      video.preload = "auto";
    }
    const videoReady =
      !forceFrames &&
      !video.error &&
      video.readyState >= 1 &&
      Number.isFinite(video.duration);
    const videoTarget = videoReady
      ? Math.min(video.duration - 1 / FPS, seconds)
      : seconds;
    const hiddenFrameReady =
      video.dataset.visible !== "true" &&
      video.readyState >= 2 &&
      !video.seeking;
    const displayed = hiddenFrameReady
      ? video.currentTime
      : Number.isFinite(presentedTime)
        ? presentedTime
        : video.readyState >= 2 && !video.seeking
          ? video.currentTime
          : NaN;
    const videoLag =
      videoReady && Number.isFinite(displayed)
        ? Math.abs(displayed - videoTarget)
        : Infinity;
    // Once canvas is carrying a moving section, park the video decoder until
    // the requested position settles or the frame path actually falls behind.
    const frameLag = Math.abs(sequence.currentTime - seconds);
    if (videoReady && (!usingFrames || p === raw || frameLag > 0.25))
      seek(videoTarget);

    // Only switch to canvas if it has a frame closer to the requested position.
    // Once switched, wait for the video to catch up before showing it again.
    let exact = false;
    if (
      forceFrames ||
      video.error ||
      (p > 0 && (usingFrames || videoLag > 0.16))
    ) {
      exact = sequence.render(seconds, progressToSeconds(raw), now);
      const canvasLag = Math.abs(sequence.currentTime - seconds);
      if (
        forceFrames ||
        video.error ||
        (!usingFrames &&
          Number.isFinite(canvasLag) &&
          canvasLag < videoLag &&
          canvasLag <= 0.15)
      ) {
        usingFrames = true;
      }
      if (
        !forceFrames &&
        videoReady &&
        videoLag <= 0.07 &&
        !video.seeking &&
        (p === raw || canvasLag > 0.25)
      )
        usingFrames = false;
    } else {
      usingFrames = false;
    }

    const videoVisible =
      !forceFrames && !usingFrames && Number.isFinite(displayed);
    setVisible(video, videoVisible);
    const canvasVisible =
      (forceFrames || usingFrames) && Number.isFinite(sequence.currentTime);
    setVisible(canvas, canvasVisible);
    const mediaMode = videoVisible ? "video" : "frames";
    if (canvas.dataset.mode !== mediaMode) canvas.dataset.mode = mediaMode;
    const visibleMedia = videoVisible
      ? "video"
      : canvasVisible
        ? "canvas"
        : "poster";
    if (film.dataset.media !== visibleMedia) film.dataset.media = visibleMedia;

    if (!forceFrames && p === 0 && !video.error) {
      needsFrame ||= video.seeking;
      notify("");
      return p;
    }
    const synchronized = videoVisible ? videoLag <= 0.16 : exact;
    needsFrame ||= !synchronized || (!forceFrames && video.seeking);
    if (synchronized) {
      missingAt = 0;
      notify("");
      // The very slow detail drift does not require a 60Hz loop at rest.
      if (p === raw && detail && !reduced && !video.seeking) frameDelay = 32;
    } else {
      if (!missingAt) missingAt = now;
      if (now - missingAt > 900) notify("buffering");
    }
    return p;
  }

  return {
    update,
    resize,
    get needsFrame() {
      return needsFrame;
    },
    get frameDelay() {
      return frameDelay;
    },
    dispose() {
      disposed = true;
      sequence.dispose();
      for (const event of mediaEvents) video.removeEventListener(event, wake);
      if (videoFrameCallback)
        video.cancelVideoFrameCallback(videoFrameCallback);
      unloadVideo();
    },
  };
}
