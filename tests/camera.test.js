import test from "node:test";
import assert from "node:assert/strict";
import { cameraAt, detailAt, inspectionDetails, studioDetails, cameraTracks } from "../src/data/details.js";

import { frameCamera } from "../src/utils/cameraFraming.js";

const beats=[...inspectionDetails,...studioDetails];

test("seven detail shots alternate text sides with controlled closeups",()=>{
  beats.forEach((beat,i)=>{
    const p=(beat.start+beat.end)/2;
    assert.equal(detailAt(p),beat);
    assert.equal(beat.side,i%2===0?"left":"right");
    const camera=cameraAt(p,false,0);
    assert.ok(camera.zoom>=1.65&&camera.zoom<1.85);
    assert.ok(camera.x>=0&&camera.x<=100);
    assert.ok(camera.y>=0&&camera.y<=100);
    assert.ok(cameraAt(p,true,0).zoom<camera.zoom);
  });
});

test("a stopped shot keeps its framing while the camera subtly drifts",()=>{
  for(const d of beats){
    const p=(d.start+d.end)/2;
    const first=cameraAt(p,false,1000);
    const next=cameraAt(p,false,3000);
    assert.notEqual(first.dx,next.dx);
    assert.ok(Math.abs(first.zoom-next.zoom)<.02);
    assert.ok(Math.abs(first.dx-next.dx)<.75);
    assert.ok(Math.abs(first.dy-next.dy)<.5);
  }
});

test("the camera approaches before the first detail and releases after the last detail", () => {
  for (const [index, group] of [inspectionDetails, studioDetails].entries()) {
    const { start, end } = cameraTracks[index];
    assert.ok(start < group[0].start);
    assert.ok(end > group.at(-1).end);
    assert.equal(cameraAt(start, false, 0).zoom, 1);
    assert.equal(cameraAt(end, false, 0).zoom, 1);
    assert.ok(cameraAt(group[0].start, false, 0).zoom > 1);
    assert.ok(cameraAt(group.at(-1).end, false, 0).zoom > 1);
  }
});

test("detail-to-detail movement holds a continuous closeup without zooming back out", () => {
  for (const group of [inspectionDetails, studioDetails]) {
    for (let index = 0; index < group.length - 1; index++) {
      const first = group[index];
      const second = group[index + 1];
      const before = cameraAt(first.end - 1e-8, false, 0);
      const after = cameraAt(first.end + 1e-8, false, 0);
      assert.ok(Math.abs(before.zoom - after.zoom) < .001);
      assert.ok(Math.abs(before.focus.x - after.focus.x) < .001);
      assert.ok(Math.abs(before.focus.y - after.focus.y) < .001);
      assert.equal(before.focus.blend, 1);
      assert.ok(before.zoom >= Math.min(first.zoom, second.zoom) - .006);
    }
  }
});

test("feature following keeps the source image covering desktop and mobile", () => {
  for (const item of beats) {
    for (const [width, height, mobile] of [[1440, 900, false], [390, 844, true]]) {
      const camera = cameraAt((item.start + item.end) / 2, mobile, 0);
      const framing = frameCamera(camera, width, height, mobile);
      assert.ok(framing.x >= 0 && framing.x <= 100);
      assert.ok(framing.y >= 0 && framing.y <= 100);
      assert.equal(camera.focus.blend, 1);
    }
  }
  assert.deepEqual(frameCamera({ zoom: 1, x: 65, y: 50 }, 1440, 900), { x: 65, y: 50 });
});
