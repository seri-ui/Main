import {
  MEDIA_FPS as FPS,
  FRAME_COUNT,
  FRAMES_PER_SHEET as PER_SHEET,
  MEDIA_WIDTH,
  MEDIA_HEIGHT,
  frameAt,
  mediaAssets,
} from "../data/mediaConfig.js";
import { clamp } from "./math.js";

const SHEET_COUNT = FRAME_COUNT / PER_SHEET;

export function createFrameSequence(canvas, baseUrl, wake, present) {
  canvas.width = MEDIA_WIDTH;
  canvas.height = MEDIA_HEIGHT;
  const ctx = canvas.getContext("2d", { alpha: false });
  const cache = new Map();
  const failures = new Map();
  const blobs = new Map();
  let blobBytes = 0;
  const limitedDevice =
    (navigator.deviceMemory > 0 && navigator.deviceMemory <= 4) ||
    (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4);
  const cacheLimit = limitedDevice ? 4 : 6;
  const pendingLimit = limitedDevice ? 2 : 3;
  const BLOB_BUDGET = (limitedDevice ? 6 : 12) * 1024 * 1024;
  let dead = false;
  let lastFrame = -1;
  let lastWanted = -1;
  let lastTarget = -1;
  let direction = 1;
  let dirty = true;

  function close(id) {
    const entry = cache.get(id);
    if (!entry) return;
    entry.controller?.abort();
    entry.bitmap?.close();
    if (entry.image) {
      entry.image.onload = null;
      entry.image.onerror = null;
      entry.image.removeAttribute("src");
    }
    cache.delete(id);
  }

  function load(id, now, urgent) {
    if (dead || cache.has(id)) return;
    const failure = failures.get(id);
    if (failure && now - failure.at < Math.min(8000, 800 * 2 ** failure.count))
      return;
    const entry = { image: null, bitmap: null, loaded: false };
    cache.set(id, entry);

    const ready = () => {
      if (dead || cache.get(id) !== entry) return;
      entry.loaded = true;
      failures.delete(id);
      dirty = true;
      wake();
    };
    const failed = () => {
      if (dead || cache.get(id) !== entry) return;
      failures.set(id, {
        at: performance.now(),
        count: (failure?.count || 0) + 1,
      });
      close(id);
      dirty = true;
      wake();
    };
    const url = new URL(
      `frame-${String(id).padStart(3, "0")}.webp?v=${mediaAssets.frameVersion}`,
      baseUrl,
    ).href;
    const loadImage = () => {
      if (typeof Image !== "function") {
        failed();
        return;
      }
      const image = new Image();
      entry.image = image;
      image.decoding = "async";
      image.fetchPriority = urgent ? "high" : "low";
      image.onload = () => {
        if (image.decode) image.decode().then(ready, ready);
        else ready();
      };
      image.onerror = failed;
      image.src = url;
    };
    if (typeof createImageBitmap === "function") {
      const controller = new AbortController();
      entry.controller = controller;
      const cachedBlob = blobs.get(id);
      if (cachedBlob) {
        blobs.delete(id);
        blobs.set(id, cachedBlob);
      }
      const request = cachedBlob
        ? Promise.resolve(cachedBlob)
        : fetch(url, {
            signal: controller.signal,
            priority: urgent ? "high" : "low",
          }).then((response) => {
            if (!response.ok) throw new Error("Frame request failed");
            return response.blob();
          });
      request
        .then((blob) => {
          if (dead || cache.get(id) !== entry) return null;
          if (!blobs.has(id)) {
            blobs.set(id, blob);
            blobBytes += blob.size;
            while (blobBytes > BLOB_BUDGET) {
              const oldest = blobs.keys().next().value;
              blobBytes -= blobs.get(oldest).size;
              blobs.delete(oldest);
            }
          }
          return createImageBitmap(blob);
        })
        .then((bitmap) => {
          if (!bitmap) return;
          if (dead || cache.get(id) !== entry) {
            bitmap.close();
            return;
          }
          entry.bitmap = bitmap;
          ready();
        })
        .catch((error) => {
          if (error.name !== "AbortError" && !dead && cache.get(id) === entry)
            loadImage();
        });
    } else {
      loadImage();
    }
  }

  function draw(frame) {
    if (frame === lastFrame) return true;
    const id = Math.floor(frame / PER_SHEET);
    const entry = cache.get(id);
    if (!entry?.loaded) return false;
    const tile = frame % PER_SHEET;
    const image = entry.bitmap || entry.image;
    const width = (entry.bitmap ? image.width : image.naturalWidth) / 2;
    const height = (entry.bitmap ? image.height : image.naturalHeight) / 2;
    try {
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      ctx.drawImage(
        image,
        (tile % 2) * width,
        Math.floor(tile / 2) * height,
        width,
        height,
        0,
        0,
        width,
        height,
      );
      present(frame);
      lastFrame = frame;
      return true;
    } catch {
      return false;
    }
  }

  function render(seconds, targetSeconds, now) {
    const frame = frameAt(seconds);
    const target = frameAt(targetSeconds);
    const id = Math.floor(frame / PER_SHEET);
    const targetId = Math.floor(target / PER_SHEET);
    const nextDirection =
      lastWanted >= 0 && frame !== lastWanted
        ? frame > lastWanted
          ? 1
          : -1
        : direction;
    const changed =
      Math.floor(lastWanted / PER_SHEET) !== id ||
      targetId !== lastTarget ||
      nextDirection !== direction;
    direction = nextDirection;
    lastWanted = frame;
    lastTarget = targetId;

    if (changed || dirty || !cache.get(id)?.loaded) {
      dirty = false;
      const desired = [
        ...new Set([
          id,
          id + direction,
          targetId,
          id - direction,
          id + 2 * direction,
          id + 3 * direction,
        ]),
      ]
        .filter((key) => key >= 0 && key < SHEET_COUNT)
        .slice(0, cacheLimit);
      for (const [key, entry] of cache) {
        if (!desired.includes(key) && !entry.loaded) close(key);
      }
      const pendingEntries = [...cache.entries()].filter(
        ([, entry]) => !entry.loaded,
      );
      if (!cache.has(id) && pendingEntries.length >= pendingLimit)
        close(pendingEntries.at(-1)[0]);
      let pending = [...cache.values()].filter((entry) => !entry.loaded).length;
      for (const key of desired) {
        if (pending >= pendingLimit) break;
        if (cache.has(key)) continue;
        if (cache.size >= cacheLimit) {
          const stale = [...cache.keys()].find(
            (cached) => !desired.includes(cached),
          );
          if (stale !== undefined) close(stale);
        }
        load(key, now, key === id || key === targetId);
        if (cache.has(key)) pending++;
      }
    }
    if (draw(frame)) return true;

    // During a fast scroll, a loaded frame may be closer than the exact frame.
    // Keep updates in the direction of travel so old frames never jump backwards.
    let closest = -1;
    let distance = lastFrame < 0 ? Infinity : Math.abs(lastFrame - frame);
    for (const [key, entry] of cache) {
      if (!entry.loaded) continue;
      const candidate = clamp(
        frame,
        key * PER_SHEET,
        Math.min(FRAME_COUNT - 1, (key + 1) * PER_SHEET - 1),
      );
      if (lastFrame >= 0 && (candidate - lastFrame) * direction < 0) continue;
      if (Math.abs(frame - candidate) < distance) {
        distance = Math.abs(frame - candidate);
        closest = candidate;
      }
    }
    if (closest >= 0 && distance <= FPS * 1.2) draw(closest);
    return false;
  }

  function clear() {
    for (const id of cache.keys()) close(id);
    lastWanted = -1;
    lastTarget = -1;
    lastFrame = -1;
    dirty = true;
  }

  return {
    render,
    clear,
    get currentTime() {
      return lastFrame < 0 ? NaN : lastFrame / FPS;
    },
    dispose() {
      dead = true;
      clear();
      blobs.clear();
      blobBytes = 0;
    },
  };
}
