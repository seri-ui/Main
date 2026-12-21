import test from "node:test";
import assert from "node:assert/strict";
import { DETAIL_ZONES, detailStepTarget, detailStepDuration, easeInOut } from "../src/utils/detailScroll.js";
for (const [index, zone] of DETAIL_ZONES.entries()) {
  test(`zone ${index + 1}: large scroll only advances one text`, () => {
    let p = zone.start - .005;
    for (const stop of zone.stops) {
      p = detailStepTarget(p, 1, 1);
      assert.equal(p, stop);
    }
    assert.ok(detailStepTarget(p, 1, 1) > zone.release);
  });
  test(`zone ${index + 1}: reverse one text`, () => {
    let p = zone.end + .005;
    for (const stop of [...zone.stops].reverse()) {
      p = detailStepTarget(p, 0, -1);
      assert.equal(p, stop);
    }
    assert.ok(detailStepTarget(p, 0, -1) < zone.approach);
  });
}
test("normal scroll outside zones", () => {
  assert.equal(detailStepTarget(.05, .10, 1), null);
  assert.equal(detailStepTarget(.8, .9, 1), null);
  assert.equal(easeInOut(0), 0);
  assert.equal(easeInOut(1), 1);
  assert.equal(easeInOut(.5), .5);
});

test("detail scrolling duration responds to source footage length", () => {
  assert.equal(detailStepDuration(0, .01), 780);
  assert.equal(detailStepDuration(0, 1 / 48), 1120);
  assert.equal(detailStepDuration(0, .1), 1800);
});
