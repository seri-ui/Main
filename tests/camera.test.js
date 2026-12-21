import test from "node:test";
import assert from "node:assert/strict";
import { cameraAt, detailAt, inspectionDetails, studioDetails } from "../src/data/details.js";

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

test("camera returns to wide angle at entrance and exit",()=>{
  for(const group of [inspectionDetails,studioDetails]){
    assert.equal(cameraAt(group[0].start,false,3000).zoom,1);
    assert.equal(cameraAt(group.at(-1).end,false,3000).zoom,1);
    for(const d of group.slice(0,-1)){
      const a=cameraAt(d.end-1e-8,false,3000);
      const b=cameraAt(d.end+1e-8,false,3000);
      assert.ok(Math.abs(a.zoom-b.zoom)<.001);
      assert.ok(Math.abs(a.x-b.x)<.001);
    }
  }
});
