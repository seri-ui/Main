import test from "node:test";
import assert from "node:assert/strict";
import { INTRO_SECONDS, INTRO_PORTION, TOTAL_SECONDS, withIntro, journeyProgress } from "../src/data/mediaConfig.js";
import { progressToSeconds } from "../src/utils/cinema.js";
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
test("text stops are shifted after the prologue", () => {
  assert.ok(DETAIL_ZONES[0].start > INTRO_PORTION);
  assert.equal(DETAIL_ZONES[0].start, withIntro(.214));
  assert.equal(DETAIL_ZONES[1].start, withIntro(.470));
});
