import { createFrameSequence } from "./frameSequence.js";
import { MEDIA_WIDTH, MEDIA_HEIGHT } from "../data/mediaConfig.js";

let renderer;
let latest;
let timer = 0;
let generation = 0;

function renderLatest() {
  clearTimeout(timer);
  timer = 0;
  if (!latest || !renderer) return;
  const exact = renderer.render(latest.seconds, latest.targetSeconds, performance.now());
  if (!exact) timer = setTimeout(renderLatest, 100);
}

self.onmessage = ({ data }) => {
  if (data.type === "init") {
    const surface = new OffscreenCanvas(MEDIA_WIDTH, MEDIA_HEIGHT);
    renderer = createFrameSequence(surface, data.baseUrl, renderLatest, frame => {
      const bitmap = surface.transferToImageBitmap();
      self.postMessage({ type: "frame", frame, generation, bitmap }, [bitmap]);
    });
    return;
  }
  if (data.type === "clear") {
    generation = data.generation;
    latest = null;
    clearTimeout(timer);
    timer = 0;
    renderer?.clear();
    return;
  }
  if (data.type === "render") {
    generation = data.generation;
    latest = data;
    renderLatest();
  }
};
