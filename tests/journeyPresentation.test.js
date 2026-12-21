import test from "node:test";
import assert from "node:assert/strict";
import { getJourneyPresentation, sameJourneyScene, INTRO_COPY_END } from "../src/data/journeyPresentation.js";
import { INTRO_PORTION, mediaProgressAt } from "../src/data/mediaConfig.js";
import { createValueStore } from "../src/utils/valueStore.js";

test("the UI changes only at chapter, detail, intro, and finale boundaries", () => {
  const initial = getJourneyPresentation(0);
  assert.equal(initial.intro, true);
  assert.equal(initial.introCopyVisible, true);
  assert.equal(initial.storyVisible, false);
  assert.equal(initial.controlsVisible, true);

  const copyHidden = getJourneyPresentation(INTRO_COPY_END);
  assert.equal(copyHidden.intro, true);
  assert.equal(copyHidden.introCopyVisible, false);
  assert.equal(sameJourneyScene(initial, copyHidden), false);

  const arrival = getJourneyPresentation(INTRO_PORTION);
  assert.equal(arrival.intro, false);
  assert.equal(arrival.storyVisible, true);
  assert.equal(sameJourneyScene(initial, arrival), false);

  const inspectionOverview = getJourneyPresentation(mediaProgressAt(14.5));
  assert.equal(inspectionOverview.chapter, 1);
  assert.equal(inspectionOverview.detail, null);
  assert.equal(inspectionOverview.storyVisible, true);

  const studioOverview = getJourneyPresentation(mediaProgressAt(23));
  assert.equal(studioOverview.chapter, 2);
  assert.equal(studioOverview.detail, null);
  assert.equal(studioOverview.storyVisible, true);

  const firstDetail = getJourneyPresentation(mediaProgressAt(16.63));
  const sameDetail = getJourneyPresentation(mediaProgressAt(16.80));
  const nextDetail = getJourneyPresentation(mediaProgressAt(17.79));
  assert.equal(firstDetail.detail.title, "자체 진단 기준");
  assert.equal(sameJourneyScene(firstDetail, sameDetail), true);
  assert.ok(firstDetail.storyOpacity > .99);
  assert.ok(getJourneyPresentation(mediaProgressAt(16.12)).storyOpacity < .01);
  assert.ok(getJourneyPresentation(mediaProgressAt(17.149)).storyOpacity < .01);
  assert.equal(sameJourneyScene(firstDetail, nextDetail), false);

  const exit = getJourneyPresentation(mediaProgressAt(19.82));
  assert.equal(exit.storyVisible, false);
  assert.equal(exit.storyOpacity, 0);
  assert.equal(exit.detail, null);
});

test("finale transforms can update independently of the React scene", () => {
  const first = getJourneyPresentation(mediaProgressAt(44));
  const second = getJourneyPresentation(mediaProgressAt(45));
  assert.equal(first.finaleVisible, true);
  assert.notEqual(first.finaleProgress, second.finaleProgress);
  assert.equal(sameJourneyScene(first, second), true);

  const interactive = getJourneyPresentation(mediaProgressAt(47.98));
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
