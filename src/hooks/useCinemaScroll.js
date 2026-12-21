import { useCallback, useEffect, useRef, useState } from "react";
import { createCinema } from "../utils/cinema.js";
import { withIntro } from "../data/mediaConfig.js";
import { getJourneyPresentation, sameJourneyScene, INTRO_COPY_END } from "../data/journeyPresentation.js";
import { clamp, lerp, smoothStep } from "../utils/math.js";
import { createPlaybackPlan, playbackProgress } from "../utils/autoplay.js";
import { reducedMotionQuery } from "../styles/breakpoints.js";
import { detailStepDuration, detailStepTarget } from "../utils/detailScroll.js";

const GESTURE_GAP = 210;
const STEP_SETTLE = 250;

export default function useCinemaScroll({ root, canvas, video, film, finale, introCopy, progressLine }) {
  const engine = useRef(null);
  const raf = useRef(0);
  const idleTimer = useRef(0);
  const animation = useRef(null);
  const lockedUntil = useRef(0);
  const currentTarget = useRef(null);
  const lastWheel = useRef(-Infinity);
  const wheelConsumed = useRef(false);
  const jump = useRef(false);
  const endPinned = useRef(false);
  const touch = useRef(null);
  const lastTouch = useRef(-Infinity);
  const previousScroll = useRef(0);
  const range = useRef(0);
  const scheduleFrame = useRef(() => {});
  const publishedFinaleProgress = useRef(0);
  const publishedIntroOpacity = useRef(1);
  const publishedLineProgress = useRef(0);
  const storyNode = useRef(null);
  const publishedStoryOpacity = useRef(1);
  const presentedProgress = useRef(0);
  const autoplay = useRef(null);
  const buffering = useRef(false);
  const publishedAtStart = useRef(window.scrollY <= 1);

  const [atStart, setAtStart] = useState(() => window.scrollY <= 1);
  const [scene, setScene] = useState(() => getJourneyPresentation(0));
  const [playing, setPlaying] = useState(false);
  const publishedScene = useRef(scene);
  const [mediaStatus, setMediaStatus] = useState("");

  const getRange = useCallback(() => range.current ||
    Math.max(1, (root.current?.offsetHeight || 0) - window.innerHeight), [root]);
  const getRaw = useCallback(() => clamp(window.scrollY / getRange()), [getRange]);

  const bindIntroCopy = useCallback(element => {
    introCopy.current = element;
    if (element) element.style.setProperty("--intro-opacity", publishedIntroOpacity.current.toFixed(4));
  }, [introCopy]);

  const bindStory = useCallback(element => {
    storyNode.current = element;
    if (element) element.style.setProperty("--story-opacity", publishedStoryOpacity.current.toFixed(4));
  }, []);

  const cancelAnimation = useCallback(() => {
    animation.current = null;
    currentTarget.current = null;
    lockedUntil.current = 0;
  }, []);

  const stopPlayback = useCallback(() => {
    if (!autoplay.current) return;
    autoplay.current = null;
    setPlaying(false);
  }, []);

  const togglePlayback = useCallback(() => {
    if (autoplay.current) {
      stopPlayback();
      return;
    }
    cancelAnimation();
    endPinned.current = false;
    wheelConsumed.current = false;
    lastWheel.current = -Infinity;
    lastTouch.current = -Infinity;
    touch.current = null;
    const plan = createPlaybackPlan(presentedProgress.current);
    if (!plan.duration) return;
    autoplay.current = { plan, elapsed: 0, lastTime: null };
    setPlaying(true);
    scheduleFrame.current();
  }, [cancelAnimation, stopPlayback]);

  const animateTo = useCallback((target, duration, lock = true) => {
    if (!root.current) return;
    cancelAnimation();
    const reduced = matchMedia(reducedMotionQuery).matches;
    const to = clamp(target);
    const start = presentedProgress.current;
    const travelDuration = duration ?? detailStepDuration(start, to);
    const started = performance.now();
    currentTarget.current = to;
    lockedUntil.current = lock ? started + (reduced ? 0 : travelDuration) + STEP_SETTLE : started;
    if (reduced || travelDuration === 0) {
      window.scrollTo({ top: Math.round(to * getRange()), behavior: "instant" });
      jump.current = true;
      scheduleFrame.current();
      currentTarget.current = null;
      return;
    }

    animation.current = { start, target: to, duration: travelDuration, elapsed: 0, lastTime: started, lock };
    scheduleFrame.current();
  }, [root, cancelAnimation, getRange]);

  useEffect(() => {
    let destroyed = false;
    const frame = time => {
      raf.current = 0;
      if (destroyed || !root.current) return;
      const playback = autoplay.current;
      let playbackHolding = false;
      if (playback) {
        const delta = playback.lastTime === null ? 0 :
          Math.min(100, Math.max(0, time - playback.lastTime));
        playback.lastTime = time;
        if (!document.hidden && !buffering.current) playback.elapsed += delta;
        const position = playbackProgress(playback.plan, playback.elapsed);
        playbackHolding = playback.position === position;
        playback.position = position;
        const top = Math.round(position * getRange());
        if (Math.abs(window.scrollY - top) >= 1) {
          window.scrollTo({ top, behavior: "instant" });
        }
        if (position >= 1) {
          endPinned.current = true;
          stopPlayback();
        }
      }
      const activeAnimation = animation.current;
      if (activeAnimation) {
        const delta = Math.min(100, Math.max(0, time - activeAnimation.lastTime));
        activeAnimation.lastTime = time;
        if (!document.hidden && !buffering.current) activeAnimation.elapsed += delta;
        const elapsed = clamp(activeAnimation.elapsed / activeAnimation.duration);
        if (activeAnimation.lock) {
          lockedUntil.current = time + Math.max(0, activeAnimation.duration - activeAnimation.elapsed) + STEP_SETTLE;
        }
        const top = Math.round(
          lerp(activeAnimation.start, activeAnimation.target, smoothStep(elapsed)) * getRange()
        );
        if (Math.abs(window.scrollY - top) >= 1) {
          window.scrollTo({ top, behavior: "instant" });
        }
        if (elapsed === 1) {
          animation.current = null;
          currentTarget.current = null;
        }
      }
      if (endPinned.current && Math.abs(window.scrollY - getRange()) > 1) {
        window.scrollTo({ top: getRange(), behavior: "instant" });
        jump.current = true;
      }
      const rawProgress = endPinned.current ? 1 : getRaw();
      const smoothProgress = engine.current
        ? engine.current.update(rawProgress, time, jump.current || Boolean(playback || activeAnimation))
        : rawProgress;
      presentedProgress.current = smoothProgress;
      jump.current = false;

      const nextScene = getJourneyPresentation(smoothProgress);
      if (!sameJourneyScene(publishedScene.current, nextScene)) {
        publishedScene.current = nextScene;
        setScene(nextScene);
      }
      if (nextScene.storyOpacity !== publishedStoryOpacity.current) {
        publishedStoryOpacity.current = nextScene.storyOpacity;
        storyNode.current?.style.setProperty("--story-opacity", nextScene.storyOpacity.toFixed(4));
      }
      const lineProgress = Math.round(smoothProgress * 10000) / 10000;
      if (lineProgress !== publishedLineProgress.current && progressLine.current) {
        publishedLineProgress.current = lineProgress;
        progressLine.current.style.setProperty("--journey-progress", String(lineProgress));
      }
      const introOpacity = 1 - clamp(smoothProgress / INTRO_COPY_END);
      if (introOpacity !== publishedIntroOpacity.current) {
        publishedIntroOpacity.current = introOpacity;
        introCopy.current?.style.setProperty("--intro-opacity", introOpacity.toFixed(4));
      }
      const atTop = window.scrollY <= 1;
      if (atTop !== publishedAtStart.current) {
        publishedAtStart.current = atTop;
        setAtStart(atTop);
      }

      if (nextScene.finaleProgress !== publishedFinaleProgress.current && finale.current) {
        publishedFinaleProgress.current = nextScene.finaleProgress;
        const offset = `${((1 - nextScene.finaleProgress) * 100).toFixed(3)}%`;
        finale.current.style.setProperty("--finale-offset", offset);
      }
      if (autoplay.current) schedule(buffering.current || playbackHolding ? 32 : 0);
      else if (animation.current) schedule(buffering.current ? 32 : 0);
      else if (engine.current?.needsFrame) schedule(engine.current.frameDelay);
    };

    const schedule = (delay = 0) => {
      if (destroyed || raf.current) return;
      if (typeof delay !== "number" || delay <= 0) {
        clearTimeout(idleTimer.current);
        idleTimer.current = 0;
        raf.current = requestAnimationFrame(frame);
      } else if (!idleTimer.current) {
        idleTimer.current = setTimeout(() => {
          idleTimer.current = 0;
          if (!destroyed && !raf.current) raf.current = requestAnimationFrame(frame);
        }, delay);
      }
    };
    scheduleFrame.current = schedule;
    const resize = () => {
      range.current = Math.max(1, (root.current?.offsetHeight || 0) - window.innerHeight);
      engine.current?.resize();
      schedule();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    if (root.current) resizeObserver.observe(root.current);
    window.addEventListener("resize", resize);

    try {
      engine.current = createCinema({
        canvas: canvas.current,
        video: video.current,
        film: film.current
      }, status => {
        buffering.current = status === "buffering";
        setMediaStatus(status);
      }, schedule);
    } catch (error) {
      console.error("Cinema initialization:", error);
    }

    const isIgnored = event => {

      return event.target instanceof Element &&
        Boolean(event.target.closest(".site-header, input, textarea, select, [contenteditable=true]"));
    };

    const wheel = event => {
      if (event.ctrlKey || isIgnored(event) || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (Math.abs(event.deltaY) < 1) return;
      stopPlayback();
      endPinned.current = false;
      const now = performance.now();
      const isNew = now - lastWheel.current > GESTURE_GAP;
      if (isNew) wheelConsumed.current = false;
      lastWheel.current = now;

      if (now < lockedUntil.current || wheelConsumed.current) {
        event.preventDefault();
        wheelConsumed.current = true;
        return;
      }

      const direction = Math.sign(event.deltaY);
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      const p = getRaw();
      const projected = clamp(p + event.deltaY * unit / getRange());
      const target = detailStepTarget(p, projected, direction);
      if (target !== null) {
        event.preventDefault();
        wheelConsumed.current = true;
        animateTo(target);
      }
    };

    const touchStart = event => {
      if (event.touches.length !== 1 || isIgnored(event)) { touch.current = null; return; }
      touch.current = { y: event.touches[0].clientY, consumed: false };
      lastTouch.current = performance.now();
      previousScroll.current = getRaw();
    };
    const touchMove = event => {
      const state = touch.current;
      if (!state || event.touches.length !== 1) return;
      const y = event.touches[0].clientY;
      const delta = state.y - y;
      if (Math.abs(delta) < 12 && !state.consumed) return;
      stopPlayback();
      endPinned.current = false;
      lastTouch.current = performance.now();
      if (state.consumed || lastTouch.current < lockedUntil.current) {
        if (event.cancelable) event.preventDefault();
        state.consumed = true;
        return;
      }
      const p = getRaw();
      const target = detailStepTarget(p, clamp(p + delta / getRange()), Math.sign(delta));
      if (target !== null && event.cancelable) {
        event.preventDefault();
        state.consumed = true;
        animateTo(target);
      } else state.y = y;
    };
    const touchEnd = () => { touch.current = null; lastTouch.current = performance.now(); };

    const scroll = () => {
      schedule();
      const start = window.scrollY <= 1;
      if (start !== publishedAtStart.current) {
        publishedAtStart.current = start;
        setAtStart(start);
      }
      const p = getRaw();
      const prev = previousScroll.current;
      previousScroll.current = p;
      if (autoplay.current || animation.current || currentTarget.current !== null ||
          performance.now() < lockedUntil.current ||
          performance.now() - lastTouch.current > 1250 || Math.abs(p - prev) < .0005) return;
      const target = detailStepTarget(prev, p, Math.sign(p - prev));
      if (target !== null) animateTo(target);
    };

    const keyDown = event => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || isIgnored(event)) return;
      if ([" ", "Enter"].includes(event.key) && event.target instanceof Element && event.target.closest("button,a,summary")) return;
      const direction = ["ArrowDown", "PageDown", " "].includes(event.key) ? 1 :
        ["ArrowUp", "PageUp"].includes(event.key) ? -1 : 0;
      if (direction || event.key === "Home" || event.key === "End") stopPlayback();
      if (event.key === "Home" || event.key === "End") endPinned.current = false;
      if (!direction) return;
      endPinned.current = false;
      if (performance.now() < lockedUntil.current) { event.preventDefault(); return; }
      const p = getRaw();
      const target = detailStepTarget(p, clamp(p + direction * window.innerHeight / getRange()), direction);
      if (target !== null) { event.preventDefault(); animateTo(target); }
    };

    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("touchstart", touchStart, { passive: true });
    window.addEventListener("touchmove", touchMove, { passive: false });
    window.addEventListener("touchend", touchEnd, { passive: true });
    window.addEventListener("touchcancel", touchEnd, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("keydown", keyDown);
    schedule();
    return () => {
      destroyed = true;
      autoplay.current = null;
      cancelAnimationFrame(raf.current);
      clearTimeout(idleTimer.current);
      idleTimer.current = 0;
      raf.current = 0;
      scheduleFrame.current = () => {};
      resizeObserver.disconnect();
      window.removeEventListener("resize", resize);
      cancelAnimation();
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("touchstart", touchStart);
      window.removeEventListener("touchmove", touchMove);
      window.removeEventListener("touchend", touchEnd);
      window.removeEventListener("touchcancel", touchEnd);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", keyDown);
      engine.current?.dispose();
      engine.current = null;
    };
  }, [root, canvas, video, film, finale, introCopy, progressLine, getRange, getRaw,
    animateTo, cancelAnimation, stopPlayback]);

  const scrollTo = useCallback((p, raw = false, instant = false) => {
    stopPlayback();
    wheelConsumed.current = false;
    lastTouch.current = -Infinity;
    const target = raw ? p : withIntro(p);
    endPinned.current = instant && target >= 1;
    animateTo(target, instant ? 0 : 900, false);
  }, [animateTo, stopPlayback]);

  const advanceDetail = useCallback(() => {
    stopPlayback();
    if (performance.now() < lockedUntil.current) return true;
    const p = getRaw();
    const target = detailStepTarget(p, clamp(p + window.innerHeight / getRange()), 1);
    if (target === null) return false;
    animateTo(target);
    return true;
  }, [animateTo, getRange, getRaw, stopPlayback]);

  return { scene, mediaStatus, scrollTo, advanceDetail, atStart, playing, togglePlayback, bindIntroCopy, bindStory };
}
