import { MEDIA_WIDTH, MEDIA_HEIGHT, MOBILE_FRAME_HEIGHT_RATIO } from "../data/mediaConfig.js";
import { clamp, lerp } from "./math.js";

const mediaAspect = MEDIA_WIDTH / MEDIA_HEIGHT;

// Solve for the existing cover/zoom anchor that places a source-frame
// feature at a desired screen position. Clamp the camera to the image bounds
// so following a car near an edge never reveals an empty background.
export function frameCamera(camera, width, height, mobile = false) {
  if (!camera.focus || camera.focus.blend === 0 || width <= 0 || height <= 0) {
    return { x: camera.x, y: camera.y };
  }

  const frameHeight = mobile ? height * MOBILE_FRAME_HEIGHT_RATIO : height;
  const mediaWidth = Math.max(width, frameHeight * mediaAspect);
  const mediaHeight = Math.max(frameHeight, width / mediaAspect);
  const scaledWidth = mediaWidth * camera.zoom;
  const scaledHeight = mediaHeight * camera.zoom;
  const { focus } = camera;

  const anchor = (viewport, content, feature, target, fallback) => {
    const available = content - viewport;
    if (available <= 0) return fallback;
    const offset = feature * content - target * viewport;
    return clamp(offset / available) * 100;
  };

  const x = anchor(width, scaledWidth, focus.x, focus.screenX, camera.x);
  const y = anchor(frameHeight, scaledHeight, focus.y, focus.screenY, camera.y);
  // Include the small resting drift in the clamped anchor as well. At a
  // frame edge this prevents the animated crop from exposing a background strip.
  const driftedAnchor = (base, target, viewport, content, drift = 0) => {
    const available = content - viewport;
    const driftInAnchor = available > 0 ? drift * viewport / available : 0;
    return clamp(lerp(base, target, focus.blend) - driftInAnchor, 0, 100);
  };

  return {
    x: driftedAnchor(camera.x, x, width, scaledWidth, camera.dx),
    y: driftedAnchor(camera.y, y, frameHeight, scaledHeight, camera.dy),
  };
}
