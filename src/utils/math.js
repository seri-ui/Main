export const clamp = (value, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export const lerp = (start, end, progress) => start + (end - start) * progress;

export function smoothStep(value) {
  const x = clamp(value);
  return x * x * (3 - 2 * x);
}

export function smootherStep(value) {
  const x = clamp(value);
  return x * x * x * (x * (x * 6 - 15) + 10);
}
