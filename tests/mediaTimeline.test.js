import test from "node:test";
import assert from "node:assert/strict";
import {
  INTRO_SECONDS, INTRO_PORTION, TOTAL_SECONDS, withIntro, journeyProgress, mediaProgressAt,
} from "../src/data/mediaConfig.js";
import { progressToSeconds, journeyTiming, mediaTimeline } from "../src/data/mediaTimeline.js";
import { chapters, phase } from "../src/data/chapters.js";
import { DETAIL_ZONES } from "../src/utils/detailScroll.js";

test("the prologue seamlessly enters the original film timeline", () => {
  assert.equal(INTRO_SECONDS, 8);
  assert.equal(progressToSeconds(0), 0);
  assert.equal(progressToSeconds(INTRO_PORTION / 2), 4);
  assert.equal(progressToSeconds(INTRO_PORTION), 8);
  assert.equal(journeyProgress(INTRO_PORTION), 0);
  assert.equal(progressToSeconds(1), TOTAL_SECONDS);
  assert.equal(TOTAL_SECONDS, 48);
});

test("equal scroll distance advances equal source video time", () => {
  for (let step = 0; step < 100; step++) {
    const start = step / 100;
    const end = (step + 1) / 100;
    assert.ok(Math.abs(progressToSeconds(end) - progressToSeconds(start) - .48) < 1e-9);
  }
  for (const [progress, seconds] of mediaTimeline.slice(1)) {
    assert.ok(Math.abs(progressToSeconds(withIntro(progress)) - (INTRO_SECONDS + seconds)) < 1e-6);
  }
});

test("chapter titles appear as the source locations become visible", () => {
  for (const [index, seconds] of [14, 22.5, 30, 40].entries()) {
    const position = mediaProgressAt(seconds);
    assert.equal(phase(journeyProgress(position)), index + 1);
    assert.ok(Math.abs(progressToSeconds(withIntro(chapters[index + 1].at)) - seconds) < 1e-9);
  }
});

test("detail stops remain on their authored video times", () => {
  const expectedTimes = [journeyTiming.inspectionDetails, journeyTiming.studioDetails];
  for (const [index, zone] of DETAIL_ZONES.entries()) {
    const times = expectedTimes[index];
    assert.ok(zone.start > INTRO_PORTION);
    assert.ok(Math.abs(progressToSeconds(zone.start) - (INTRO_SECONDS + times[0])) < 1e-6);
    assert.ok(Math.abs(progressToSeconds(zone.end) - (INTRO_SECONDS + times.at(-1))) < 1e-6);
    for (const [stopIndex, stop] of zone.stops.entries()) {
      const expected = INTRO_SECONDS + (times[stopIndex] + times[stopIndex + 1]) / 2;
      assert.ok(Math.abs(progressToSeconds(stop) - expected) < 1e-6);
    }
  }
});
