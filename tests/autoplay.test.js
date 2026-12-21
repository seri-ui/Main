import test from "node:test";
import assert from "node:assert/strict";
import { createPlaybackPlan, playbackProgress, DETAIL_HOLD_MS } from "../src/utils/autoplay.js";
import { DETAIL_ZONES } from "../src/utils/detailScroll.js";
import { progressToSeconds } from "../src/utils/cinema.js";

test("automatic playback visits and holds at all seven original detail stops", () => {
  const plan = createPlaybackPlan();
  const holds = plan.segments.filter(segment => segment.type === "hold");
  assert.deepEqual(holds.map(segment => segment.from), DETAIL_ZONES.flatMap(zone => zone.stops));
  for (const segment of holds) {
    assert.equal(segment.end - segment.start, DETAIL_HOLD_MS);
    assert.equal(playbackProgress(plan, segment.start + 1000), segment.from);
  }
});

test("playback preserves real video timing outside detail zones", () => {
  const plan = createPlaybackPlan();
  assert.ok(Math.abs(progressToSeconds(playbackProgress(plan, 4000)) - 4) < .001);
  for (const segment of plan.segments.filter(item => item.type === "travel")) {
    const elapsed = (segment.start + segment.end) / 2;
    const expected = (progressToSeconds(segment.from) + progressToSeconds(segment.to)) / 2;
    assert.ok(Math.abs(progressToSeconds(playbackProgress(plan, elapsed)) - expected) < .001);
  }
});

test("playback progress is monotonic and ends at the main section", () => {
  const plan = createPlaybackPlan();
  let previous = 0;
  for (let elapsed = 0; elapsed < plan.duration; elapsed += 20) {
    const progress = playbackProgress(plan, elapsed);
    assert.ok(progress >= previous - .000001);
    previous = progress;
  }
  assert.equal(playbackProgress(plan, plan.duration), 1);
});

test("close-up transitions join normal playback at its velocity and only stop at detail holds", () => {
  const plan = createPlaybackPlan();
  for (const zone of DETAIL_ZONES) {
    const entry = plan.segments.find(segment => segment.type === "approach" && segment.from === zone.approach);
    const exit = plan.segments.find(segment => segment.type === "release" && segment.to === zone.release);
    assert.equal(entry.to, zone.stops[0]);
    assert.equal(exit.from, zone.stops.at(-1));
    for (const time of [entry.start, exit.end]) {
      const left = progressToSeconds(playbackProgress(plan, time - 1));
      const right = progressToSeconds(playbackProgress(plan, time + 1));
      assert.ok(Math.abs((right - left) * 500 - 1) < .015);
    }
  }
  for (const segment of plan.segments.filter(item => item.type === "detail")) {
    assert.ok(segment.end - segment.start < 1801);
  }
});

test("playing from an already visited detail does not restart the introduction", () => {
  const from = DETAIL_ZONES[1].stops[1];
  const plan = createPlaybackPlan(from);
  assert.equal(playbackProgress(plan, 0), from);
  assert.deepEqual(plan.segments.filter(segment => segment.type === "hold").map(segment => segment.from),
    DETAIL_ZONES[1].stops.slice(1));

  const nearby = createPlaybackPlan(from - .0001);
  assert.equal(nearby.segments[0].type, "hold");
});

test("an already completed journey does not start a new playback", () => {
  assert.equal(createPlaybackPlan(1).duration, 0);
});
