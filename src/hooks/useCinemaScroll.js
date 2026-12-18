import { useCallback, useEffect, useRef, useState } from "react";
import { createCinema } from "../utils/cinema.js";
import { journeyProgress, withIntro } from "../data/mediaConfig.js";
import { phase } from "../data/chapters.js";
import { detailStepTarget, easeInOut } from "../utils/detailScroll.js";

const clamp = value => Math.min(1, Math.max(0, value));
const GESTURE_GAP = 210;
const STEP_DURATION = 1600;
const STEP_SETTLE = 550;

export default function useCinemaScroll({ root, canvas, video, detailVideo, film }) {
  const engine = useRef(null);
  const raf = useRef(0);
  const animation = useRef(0);
  const lockedUntil = useRef(0);
  const currentTarget = useRef(null);
  const lastWheel = useRef(-Infinity);
  const wheelConsumed = useRef(false);
  const jump = useRef(false);
  const endPinned = useRef(false);
  const touch = useRef(null);
  const lastTouch = useRef(-Infinity);
  const previousScroll = useRef(0);

  const [atStart, setAtStart] = useState(() => window.scrollY <= 1);
  const [progress, setProgress] = useState(0);
  const [chapter, setChapter] = useState(0);
  const [mediaStatus, setMediaStatus] = useState("");

  const getRange = useCallback(() => Math.max(1, (root.current?.offsetHeight || 0) - window.innerHeight), [root]);
  const getRaw = useCallback(() => clamp(window.scrollY / getRange()), [getRange]);

  const cancelAnimation = useCallback(() => {
    cancelAnimationFrame(animation.current);
    animation.current = 0;
    currentTarget.current = null;
    lockedUntil.current = 0;
  }, []);

  const animateTo = useCallback((target, duration = STEP_DURATION, lock = true) => {
    if (!root.current) return;
    cancelAnimation();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const to = clamp(target);
    const start = getRaw();
    const started = performance.now();
    currentTarget.current = to;
    lockedUntil.current = lock ? started + (reduced ? 0 : duration) + STEP_SETTLE : started;
    if (reduced || duration === 0) {
      window.scrollTo({ top: Math.round(to * getRange()), behavior: "instant" });
      jump.current = true;
      currentTarget.current = null;
      return;
    }

    const tick = now => {
      const t = Math.min(1, (now - started) / duration);
      window.scrollTo({ top: Math.round((start + (to - start) * easeInOut(t)) * getRange()), behavior: "instant" });
      if (t < 1) animation.current = requestAnimationFrame(tick);
      else {
        animation.current = 0;
        currentTarget.current = null;
      }
    };
    animation.current = requestAnimationFrame(tick);
  }, [root, cancelAnimation, getRange, getRaw]);

  useEffect(() => {
    let destroyed = false;
    try {
      engine.current = createCinema({
        canvas: canvas.current,
        video: video.current,
        detailVideo: detailVideo.current,
        film: film.current
      }, setMediaStatus);
    } catch (error) {
      console.error("Cinema initialization:", error);
    }

    const frame = time => {
      if (destroyed || !root.current) return;
      if (endPinned.current && Math.abs(window.scrollY - getRange()) > 1) {
        window.scrollTo({ top: getRange(), behavior: "instant" });
        jump.current = true;
      }
      const rawProgress = endPinned.current ? 1 : getRaw();
      const smoothProgress = engine.current
        ? engine.current.update(rawProgress, time, jump.current)
        : rawProgress;
      jump.current = false;

      setProgress(previous =>
        Math.abs(previous - smoothProgress) > .001 || smoothProgress === 0 || smoothProgress === 1
          ? smoothProgress : previous
      );
      setChapter(phase(journeyProgress(smoothProgress)));
      raf.current = requestAnimationFrame(frame);
    };

    const isIgnored = event => {

      return event.target instanceof Element &&
        Boolean(event.target.closest(".site-header, input, textarea, select, [contenteditable=true]"));
    };

    const wheel = event => {
      if (event.ctrlKey || isIgnored(event) || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (Math.abs(event.deltaY) < 1) return;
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
      setAtStart(window.scrollY <= 1);
      const p = getRaw();
      const prev = previousScroll.current;
      previousScroll.current = p;
      if (animation.current || currentTarget.current !== null ||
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
    raf.current = requestAnimationFrame(frame);
    return () => {
      destroyed = true;
      cancelAnimationFrame(raf.current);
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
  }, [root, canvas, video, detailVideo, film, getRange, getRaw, animateTo, cancelAnimation]);

  const scrollTo = useCallback((p, raw = false, instant = false) => {
    wheelConsumed.current = false;
    lastTouch.current = -Infinity;
    const target = raw ? p : withIntro(p);
    endPinned.current = instant && target >= 1;
    animateTo(target, instant ? 0 : 900, false);
  }, [animateTo]);

  const advanceDetail = useCallback(() => {
    if (performance.now() < lockedUntil.current) return true;
    const p = getRaw();
    const target = detailStepTarget(p, clamp(p + window.innerHeight / getRange()), 1);
    if (target === null) return false;
    animateTo(target);
    return true;
  }, [animateTo, getRange, getRaw]);

  return { progress, chapter, mediaStatus, scrollTo, advanceDetail, atStart };
}
