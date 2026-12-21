import { createFrameSequence } from "./frameSequence.js";
import {
  MEDIA_FPS as FPS,
  FRAMES_PER_SHEET as PER_SHEET,
  MEDIA_WIDTH,
  MEDIA_HEIGHT,
  frameAt,
  mediaAssets,
} from "../data/mediaConfig.js";

export function createFrameRenderer(canvas, wake) {
  const baseUrl = new URL(mediaAssets.frameDirectory, document.baseURI).href;
  const direct = () =>
    createFrameSequence(canvas, baseUrl, wake, (frame) => {
      canvas.dataset.frame = String(frame);
    });

  if (
    typeof Worker !== "function" ||
    typeof OffscreenCanvas !== "function" ||
    typeof createImageBitmap !== "function"
  ) {
    canvas.dataset.renderer = "main";
    return direct();
  }

  let worker;
  try {
    worker = new Worker(new URL("./frameSequence.worker.js", import.meta.url), {
      type: "module",
    });
  } catch {
    canvas.dataset.renderer = "main";
    return direct();
  }

  canvas.width = MEDIA_WIDTH;
  canvas.height = MEDIA_HEIGHT;
  // A single transferred bitmap can be presented without copying the sprite
  // atlas through a main-thread drawImage call.
  const bitmapContext = canvas.getContext("bitmaprenderer");
  const context = bitmapContext || canvas.getContext("2d", { alpha: false });
  let currentFrame = -1;
  let lastRequest = null;
  let generation = 0;
  let fallback = null;
  let disposed = false;

  function present(frame, bitmap) {
    if (disposed) {
      bitmap.close();
      return;
    }
    if (bitmapContext) bitmapContext.transferFromImageBitmap(bitmap);
    else {
      context.drawImage(bitmap, 0, 0);
      bitmap.close();
    }
    currentFrame = frame;
    canvas.dataset.frame = String(frame);
    wake();
  }

  function startFallback() {
    if (disposed || fallback) return;
    worker.terminate();
    canvas.dataset.renderer = "main";
    // Keep the existing presentation context if the worker is unavailable
    // after initialization, and render into a local offscreen surface instead.
    const surface = new OffscreenCanvas(MEDIA_WIDTH, MEDIA_HEIGHT);
    fallback = createFrameSequence(surface, baseUrl, wake, (frame) => {
      present(frame, surface.transferToImageBitmap());
    });
    lastRequest = null;
    wake();
  }

  worker.onmessage = ({ data }) => {
    if (data.type !== "frame") return;
    if (data.generation !== generation || disposed || fallback) {
      data.bitmap.close();
      return;
    }
    if (
      currentFrame >= 0 &&
      lastRequest &&
      Math.abs(data.frame - lastRequest.frame) >
        Math.abs(currentFrame - lastRequest.frame)
    ) {
      data.bitmap.close();
      return;
    }
    present(data.frame, data.bitmap);
  };
  worker.onerror = startFallback;
  worker.onmessageerror = startFallback;
  worker.postMessage({ type: "init", baseUrl });
  canvas.dataset.renderer = "worker";

  return {
    render(seconds, targetSeconds, now) {
      if (fallback) return fallback.render(seconds, targetSeconds, now);
      const frame = frameAt(seconds);
      const targetSheet = Math.floor(frameAt(targetSeconds) / PER_SHEET);
      if (
        lastRequest?.frame !== frame ||
        lastRequest?.targetSheet !== targetSheet
      ) {
        lastRequest = { frame, targetSheet };
        worker.postMessage({
          type: "render",
          seconds,
          targetSeconds,
          generation,
        });
      }
      return currentFrame === frame;
    },
    get currentTime() {
      return currentFrame < 0 ? NaN : currentFrame / FPS;
    },
    clear() {
      generation++;
      currentFrame = -1;
      lastRequest = null;
      if (fallback) fallback.clear();
      else worker.postMessage({ type: "clear", generation });
    },
    dispose() {
      disposed = true;
      worker.terminate();
      fallback?.dispose();
    },
  };
}
