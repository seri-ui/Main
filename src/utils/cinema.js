

import {INTRO_SECONDS,INTRO_PORTION,ORBIT_SECONDS,ORBIT_AT,TOTAL_SECONDS,introActive,journeyProgress} from "../data/mediaConfig.js";
import {cameraAt,detailAt} from "../data/details.js";
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

const orbit=ORBIT_SECONDS;
const inspectionTimeline=orbit
 ? [[.20,8],[.214,8.04],[.269,8+orbit*.28],[.324,8+orbit*.52],[.365,8+orbit*.94],[.38,8+orbit],[.405,12+orbit]]
 : [[.20,8],[.214,8.12],[.269,9.15],[.324,10.42],[.365,11.82],[.38,11.9],[.405,12]];
const timeline=[[0,0],...inspectionTimeline,[.46,16+orbit],[.47,16.1+orbit],[.515,16.92+orbit],[.560,17.65+orbit],[.605,18.23+orbit],[.65,19.03+orbit],[.72,24+orbit],[.89,32+orbit],[1,40+orbit]];
export function progressToSeconds(progress){
 if(introActive(progress))return INTRO_SECONDS*clamp(progress/INTRO_PORTION);
 const p=clamp(journeyProgress(progress));
 for(let i=1;i<timeline.length;i++){
  const [x1,y1]=timeline[i],[x0,y0]=timeline[i-1];
  if(p<=x1)return INTRO_SECONDS+y0+(y1-y0)*((p-x0)/(x1-x0));
 }
 return TOTAL_SECONDS;
}

const FPS=18, FRAME_COUNT=TOTAL_SECONDS*FPS, PER_SHEET=12, SHEETS=FRAME_COUNT/PER_SHEET, INTRO_SHEETS=INTRO_SECONDS*FPS/PER_SHEET, ORBIT_SHEETS=ORBIT_SECONDS*FPS/PER_SHEET, ORBIT_START_SHEET=ORBIT_AT*FPS/PER_SHEET, SW=800, SH=450;
const isDetailSheet=id=>{
 const local=id-INTRO_SHEETS;
 const base=local-(local>=ORBIT_START_SHEET+ORBIT_SHEETS?ORBIT_SHEETS:0);
 return (base>=12&&base<=17)||(base>=24&&base<=29);
};
function createFrameSequence(canvas){
 const ctx=canvas.getContext('2d',{alpha:false});
 canvas.width=SW; canvas.height=SH;
 const cache=new Map(), failures=new Map();
 let dead=false, lastFrame=-1, lastWanted=-1, direction=1;
 const close=(id)=>{
  const e=cache.get(id);
  if(e){e.image.onload=null;e.image.onerror=null;e.image.removeAttribute('src');cache.delete(id)}
 };
 function load(id,now){
  if(dead||id<0||id>=SHEETS||cache.has(id))return;
  const failure=failures.get(id);
  if(failure&&now-failure.at<Math.min(8000,800*2**failure.count))return;
  const image=new Image(); image.decoding='async';
  const entry={image,loaded:false}; cache.set(id,entry);
  image.onload=()=>{
   if(dead||cache.get(id)!==entry)return;

   const ready=()=>{if(!dead&&cache.get(id)===entry){entry.loaded=true;failures.delete(id)}};
   if(image.decode)image.decode().then(ready,ready);else ready();
  };
  image.onerror=()=>{
   if(cache.get(id)!==entry)return;
   failures.set(id,{at:performance.now(),count:(failure?.count||0)+1});
   close(id);
  };
  const local=id-INTRO_SHEETS;
  const name=id<INTRO_SHEETS?'intro-'+String(id).padStart(3,'0')
    :local>=ORBIT_START_SHEET&&local<ORBIT_START_SHEET+ORBIT_SHEETS?'orbit-'+String(local-ORBIT_START_SHEET).padStart(3,'0')
    :'shot-'+String(local-(local>=ORBIT_START_SHEET+ORBIT_SHEETS?ORBIT_SHEETS:0)).padStart(3,'0');
  image.src='./frames/'+name+'.webp'+(id<INTRO_SHEETS?'?v=8':isDetailSheet(id)?'?v=9':'?v=4');
 }
 function draw(frame){
  if(frame===lastFrame)return true;
  const id=Math.floor(frame/PER_SHEET), e=cache.get(id);
  if(!e?.loaded)return false;
  const tile=frame%PER_SHEET;
  try{
   const width=e.image.naturalWidth/3,height=e.image.naturalHeight/4;
   if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
   ctx.drawImage(e.image,(tile%3)*width,Math.floor(tile/3)*height,width,height,0,0,width,height);
   lastFrame=frame;canvas.dataset.visible='true';canvas.dataset.frame=String(frame);return true;
  }catch{return false}
 }
 function render(seconds,now){
  const frame=clamp(Math.round(seconds*FPS),0,FRAME_COUNT-1),id=Math.floor(frame/PER_SHEET);
  if(lastWanted>=0&&frame!==lastWanted)direction=frame>lastWanted?1:-1;
  lastWanted=frame;

  const nearby=[id,id+direction,id-direction,id+2*direction,id+3*direction].filter(i=>i>=0&&i<SHEETS);
  const desired=nearby.some(isDetailSheet)?nearby.slice(0,3):nearby;
  for(const key of cache.keys())if(!desired.includes(key))close(key);
  for(const key of desired){
   if([...cache.values()].filter(e=>!e.loaded).length>=3)break;
   load(key,now);
  }
  if(draw(frame))return true;

  let closest=-1, distance=Infinity;
  for(const [key,e] of cache)if(e.loaded){
   const f=clamp(frame,key*PER_SHEET,Math.min(FRAME_COUNT-1,(key+1)*PER_SHEET-1));
   if(Math.abs(frame-f)<distance){distance=Math.abs(frame-f);closest=f}
  }
  if(closest>=0&&distance<=FPS*1.2)draw(closest);
  return false;
 }

 load(0,performance.now());
 return {render,dispose(){dead=true;for(const id of [...cache.keys()])close(id)}};
}

export function createCinema({canvas,video,detailVideo,film},onStatus=()=>{}){
 let p=0,last=0,disposed=false,shown=false,lastGood=0,missingAt=0,status='';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

 const forceFrames=new URLSearchParams(location.search).get('mode')==='frames'||
  matchMedia('(pointer: coarse)').matches||innerWidth<=850;
 const sequence=createFrameSequence(canvas);
 const qualityClips=[
  {start:7.5,end:12.5,src:'./video/inspection-hd.mp4?v=9'},
  {start:15.5,end:20.5,src:'./video/studio-hd.mp4?v=9'}
 ];
 let activeClip=null,qualityLastGood=0;
 function updateQuality(seconds,enabled,now){
  if(forceFrames||!detailVideo)return false;
  const time=seconds-INTRO_SECONDS;
  const next=qualityClips.find(clip=>time>=clip.start-2&&time<clip.end+.15)||null;
  if(next!==activeClip){
   detailVideo.dataset.visible='false';
   qualityLastGood=0;
   activeClip=next;
   if(next){
    detailVideo.src=next.src;
    detailVideo.preload='auto';
    detailVideo.load();
   }else{
    detailVideo.removeAttribute('src');
    detailVideo.load();
   }
  }
  if(!activeClip||!enabled||detailVideo.error||detailVideo.readyState<1||!Number.isFinite(detailVideo.duration)){
   detailVideo.dataset.visible='false';
   return false;
  }
  const target=clamp(time-activeClip.start,0,Math.max(0,detailVideo.duration-1/24));
  const diff=Math.abs(detailVideo.currentTime-target);
  if(!detailVideo.seeking&&detailVideo.readyState>=2&&diff<.075){
   qualityLastGood=now;
   detailVideo.dataset.visible='true';
  }
  if(!detailVideo.seeking&&diff>=1/48){
   try{detailVideo.currentTime=target}catch{}
  }
  if(now-qualityLastGood>320||diff>.22)detailVideo.dataset.visible='false';
  return detailVideo.dataset.visible==='true';
 }
 function notify(v){if(status!==v){status=v;onStatus(v)}}
 if(!forceFrames){
  video.src=(INTRO_SECONDS||ORBIT_SECONDS)?'./video/journey-extended.mp4?v=8':'./video/journey.mp4?v=4';
  video.preload='auto'; video.muted=true; video.playsInline=true;
  video.load();
 }
 function update(raw,now,immediate=false){
  const dt=last?Math.min(.065,(now-last)/1000):.016;last=now;
  p=(reduced||immediate)?raw:p+(raw-p)*(1-Math.exp(-dt*4.3));
  if(Math.abs(p-raw)<.0001)p=raw;
  if(disposed)return p;
  const mobile=innerWidth<=700;
  const inIntro=introActive(p);
  const q=inIntro?clamp((p/INTRO_PORTION-.75)/.25):1;
  const blend=q*q*(3-2*q);
  const camera=inIntro?{zoom:1,x:50+15*blend,y:50}:reduced?{zoom:1,x:65,y:50}:cameraAt(journeyProgress(p),mobile,now);

  if(film)film.style.setProperty('--intro-top', Math.round((innerWidth<=860?122:144)*(1-blend))+'px');
  if(film){film.style.setProperty('--shot-zoom',camera.zoom.toFixed(4));film.style.setProperty('--shot-x',camera.x.toFixed(3)+'%');film.style.setProperty('--shot-y',camera.y.toFixed(3)+'%');film.style.setProperty('--shot-dx',(camera.dx||0).toFixed(3)+'%');film.style.setProperty('--shot-dy',(camera.dy||0).toFixed(3)+'%')}
  const seconds=progressToSeconds(p);
  const qualityVisible=updateQuality(seconds,!inIntro&&Boolean(detailAt(journeyProgress(p))),now);
  if(!forceFrames&&!video.error&&video.readyState>=1&&Number.isFinite(video.duration)){
   const target=Math.min(video.duration-1/24,seconds*video.duration/TOTAL_SECONDS);
   const diff=Math.abs(video.currentTime-target);
   if(video.readyState>=2&&!video.seeking&&diff<.10){
    shown=true;lastGood=now;video.dataset.visible='true';canvas.dataset.mode='video';
   }
   if(!video.seeking&&diff>=1/48){
    try{video.currentTime=target}catch{}
   }
   if(shown&&now-lastGood>600){shown=false;video.dataset.visible='false'}
  }else if(shown){shown=false;video.dataset.visible='false'}
  if(qualityVisible||shown){missingAt=0;notify('');return p}
  canvas.dataset.mode='frames';
  const exact=sequence.render(seconds,now);
  if(exact){missingAt=0;notify('')}
  else{
   if(!missingAt)missingAt=now;

   if(now-missingAt>900)notify('buffering');
  }
  return p;
 }
 return{update,dispose(){disposed=true;sequence.dispose();video.pause();video.removeAttribute('src');video.load();if(detailVideo){detailVideo.pause();detailVideo.removeAttribute('src');detailVideo.load()}}};
}
