import test from "node:test";
import assert from "node:assert/strict";
import { getJourneyPresentation, sameJourneyScene } from "../src/data/journeyPresentation.js";
import { withIntro } from "../src/data/mediaConfig.js";
import { createValueStore } from "../src/utils/valueStore.js";

test("the UI changes only at chapter, detail, intro, and finale boundaries", () => {
  const initial = getJourneyPresentation(0);
  assert.equal(initial.intro, true);
  assert.equal(initial.storyVisible, false);
  assert.equal(initial.controlsVisible, true);

  const arrival = getJourneyPresentation(.18);
  assert.equal(arrival.intro, false);
  assert.equal(arrival.storyVisible, true);
  assert.equal(sameJourneyScene(initial, arrival), false);

  const firstDetail = getJourneyPresentation(withIntro(.24));
  const sameDetail = getJourneyPresentation(withIntro(.25));
  const nextDetail = getJourneyPresentation(withIntro(.29));
  assert.equal(firstDetail.detail.title, "자체 진단 기준");
  assert.equal(sameJourneyScene(firstDetail, sameDetail), true);
  assert.equal(sameJourneyScene(firstDetail, nextDetail), false);

  const exit = getJourneyPresentation(withIntro(.365));
  assert.equal(exit.storyVisible, false);
  assert.equal(exit.detail, null);
});

test("finale transforms can update independently of the React scene", () => {
  const first = getJourneyPresentation(withIntro(.95));
  const second = getJourneyPresentation(withIntro(.96));
  assert.equal(first.finaleVisible, true);
  assert.notEqual(first.finaleProgress, second.finaleProgress);
  assert.equal(sameJourneyScene(first, second), true);

  const interactive = getJourneyPresentation(withIntro(.9995));
  assert.equal(interactive.finaleInteractive, true);
  assert.equal(interactive.finaleComplete, false);
  const end = getJourneyPresentation(1);
  assert.equal(end.finaleComplete, true);
  assert.equal(end.controlsVisible, false);
  assert.equal(end.storyVisible, false);
  assert.equal(end.finaleProgress, 1);
  assert.equal(sameJourneyScene(interactive, end), false);
});

test("a common value store publishes changes only to active subscribers", () => {
  const store = createValueStore(0);
  const seen = [];
  const unsubscribe = store.subscribe(() => seen.push(store.getSnapshot()));
  store.set(0);
  store.set(1);
  store.set(1);
  store.set(2);
  unsubscribe();
  store.set(3);
  assert.deepEqual(seen, [1, 2]);
  assert.equal(store.getSnapshot(), 3);
});
